import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import { createClient } from "npm:@supabase/supabase-js";
import * as kv from "./kv_store.tsx";
const app = new Hono();

// Supabase Client
const supabase = createClient(
  Deno.env.get('SUPABASE_URL') ?? '',
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '',
);

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

// Initialize storage bucket
const BUCKET_NAME = 'make-c526aa4e-board-images';

async function initStorage() {
  try {
    const { data: buckets } = await supabase.storage.listBuckets();
    const bucketExists = buckets?.some(bucket => bucket.name === BUCKET_NAME);
    if (!bucketExists) {
      await supabase.storage.createBucket(BUCKET_NAME, { public: false });
      console.log(`Created bucket: ${BUCKET_NAME}`);
    }
  } catch (error) {
    console.error('Error initializing storage:', error);
  }
}

// Initialize on startup
initStorage();

// Health check endpoint
app.get("/make-server-c526aa4e/health", (c) => {
  return c.json({ status: "ok" });
});

// OPTIONS handler for CORS preflight
app.options("/make-server-c526aa4e/*", (c) => {
  return c.text('', 204);
});

// Auth middleware
async function requireAuth(c: any, next: any) {
  const accessToken = c.req.header('Authorization')?.split(' ')[1];
  if (!accessToken) {
    return c.json({ error: 'Unauthorized' }, 401);
  }
  
  const { data: { user }, error } = await supabase.auth.getUser(accessToken);
  if (!user || error) {
    return c.json({ error: 'Unauthorized' }, 401);
  }
  
  c.set('userId', user.id);
  await next();
}

// Sign up endpoint (admin only - for creating admin user)
app.post("/make-server-c526aa4e/signup", async (c) => {
  try {
    const { email, password, name } = await c.req.json();
    
    const { data, error } = await supabase.auth.admin.createUser({
      email,
      password,
      user_metadata: { name },
      // Automatically confirm the user's email since an email server hasn't been configured.
      email_confirm: true
    });
    
    if (error) {
      console.error('Sign up error:', error);
      return c.json({ error: error.message }, 400);
    }
    
    return c.json({ success: true, user: data.user });
  } catch (error) {
    console.error('Sign up error:', error);
    return c.json({ error: 'Sign up failed' }, 500);
  }
});

// Get all posts (public)
app.get("/make-server-c526aa4e/posts", async (c) => {
  try {
    const limit = c.req.query('limit');
    console.log('Fetching posts with limit:', limit);
    
    const posts = await kv.getByPrefix('post:');
    console.log('Retrieved posts count:', posts.length);
    
    // Sort by createdAt desc
    const sortedPosts = posts.sort((a: any, b: any) => 
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
    
    const limitedPosts = limit ? sortedPosts.slice(0, parseInt(limit)) : sortedPosts;
    console.log('Returning posts count:', limitedPosts.length);
    
    return c.json({ posts: limitedPosts });
  } catch (error) {
    console.error('Error fetching posts:', error);
    return c.json({ error: 'Failed to fetch posts', details: error.message }, 500);
  }
});

// Get single post (public)
app.get("/make-server-c526aa4e/posts/:id", async (c) => {
  try {
    const id = c.req.param('id');
    const post = await kv.get(`post:${id}`);
    
    if (!post) {
      return c.json({ error: 'Post not found' }, 404);
    }
    
    return c.json({ post });
  } catch (error) {
    console.error('Error fetching post:', error);
    return c.json({ error: 'Failed to fetch post' }, 500);
  }
});

// Create post (auth required)
app.post("/make-server-c526aa4e/posts", requireAuth, async (c) => {
  try {
    const { title, category, content } = await c.req.json();
    const userId = c.get('userId');
    
    const id = crypto.randomUUID();
    const post = {
      id,
      title,
      category,
      content,
      authorId: userId,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    
    await kv.set(`post:${id}`, post);
    
    return c.json({ success: true, post });
  } catch (error) {
    console.error('Error creating post:', error);
    return c.json({ error: 'Failed to create post' }, 500);
  }
});

// Update post (auth required)
app.put("/make-server-c526aa4e/posts/:id", requireAuth, async (c) => {
  try {
    const id = c.req.param('id');
    const { title, category, content } = await c.req.json();
    const userId = c.get('userId');
    
    const existingPost = await kv.get(`post:${id}`);
    if (!existingPost) {
      return c.json({ error: 'Post not found' }, 404);
    }
    
    if (existingPost.authorId !== userId) {
      return c.json({ error: 'Forbidden' }, 403);
    }
    
    const updatedPost = {
      ...existingPost,
      title,
      category,
      content,
      updatedAt: new Date().toISOString(),
    };
    
    await kv.set(`post:${id}`, updatedPost);
    
    return c.json({ success: true, post: updatedPost });
  } catch (error) {
    console.error('Error updating post:', error);
    return c.json({ error: 'Failed to update post' }, 500);
  }
});

// Delete post (auth required)
app.delete("/make-server-c526aa4e/posts/:id", requireAuth, async (c) => {
  try {
    const id = c.req.param('id');
    const userId = c.get('userId');
    
    const existingPost = await kv.get(`post:${id}`);
    if (!existingPost) {
      return c.json({ error: 'Post not found' }, 404);
    }
    
    if (existingPost.authorId !== userId) {
      return c.json({ error: 'Forbidden' }, 403);
    }
    
    await kv.del(`post:${id}`);
    
    return c.json({ success: true });
  } catch (error) {
    console.error('Error deleting post:', error);
    return c.json({ error: 'Failed to delete post' }, 500);
  }
});

// Upload image (auth required)
app.post("/make-server-c526aa4e/upload", requireAuth, async (c) => {
  try {
    const formData = await c.req.formData();
    const file = formData.get('file') as File;
    
    if (!file) {
      return c.json({ error: 'No file provided' }, 400);
    }
    
    const fileExt = file.name.split('.').pop();
    const fileName = `${crypto.randomUUID()}.${fileExt}`;
    const fileBuffer = await file.arrayBuffer();
    
    const { data, error } = await supabase.storage
      .from(BUCKET_NAME)
      .upload(fileName, fileBuffer, {
        contentType: file.type,
      });
    
    if (error) {
      console.error('Upload error:', error);
      return c.json({ error: 'Failed to upload file' }, 500);
    }
    
    // Create signed URL (valid for 1 year)
    const { data: signedUrlData } = await supabase.storage
      .from(BUCKET_NAME)
      .createSignedUrl(fileName, 31536000); // 1 year in seconds
    
    return c.json({ url: signedUrlData?.signedUrl });
  } catch (error) {
    console.error('Upload error:', error);
    return c.json({ error: 'Failed to upload file' }, 500);
  }
});

// Create sample posts (for testing - remove in production)
app.post("/make-server-c526aa4e/create-sample-posts", async (c) => {
  try {
    const samplePosts = [
      {
        id: crypto.randomUUID(),
        title: '2026년 3월 신규 회원 이벤트 안내',
        category: '이벤트',
        content: '<p>신규 회원 가입 시 첫 달 50% 할인 혜택을 드립니다. 이번 기회에 pilates illy와 함께 건강한 변화를 시작하세요!</p>',
        authorId: 'system',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      {
        id: crypto.randomUUID(),
        title: '필라테스 자세 교정의 중요성',
        category: '안내',
        content: '<p>올바른 자세는 건강한 삶의 시작입니다. pilates illy에서는 개인별 맞춤 자세 분석과 교정 프로그램을 제공합니다.</p>',
        authorId: 'system',
        createdAt: new Date(Date.now() - 86400000).toISOString(), // 1 day ago
        updatedAt: new Date(Date.now() - 86400000).toISOString(),
      },
      {
        id: crypto.randomUUID(),
        title: '부산대 장전점 그랜드 오픈',
        category: '공지',
        content: '<p>부산대 장전점이 새롭게 오픈합니다. 최신 장비와 넓은 공간에서 더욱 쾌적한 레슨을 경험하세요.</p>',
        authorId: 'system',
        createdAt: new Date(Date.now() - 172800000).toISOString(), // 2 days ago
        updatedAt: new Date(Date.now() - 172800000).toISOString(),
      },
      {
        id: crypto.randomUUID(),
        title: '3월 정기 휴무일 안내',
        category: '공지',
        content: '<p>3월 29일(토)은 정기 휴무일입니다. 고객 여러분의 양해 부탁드립니다.</p>',
        authorId: 'system',
        createdAt: new Date(Date.now() - 259200000).toISOString(), // 3 days ago
        updatedAt: new Date(Date.now() - 259200000).toISOString(),
      },
    ];

    for (const post of samplePosts) {
      await kv.set(`post:${post.id}`, post);
    }

    return c.json({ success: true, message: 'Sample posts created', count: samplePosts.length });
  } catch (error) {
    console.error('Error creating sample posts:', error);
    return c.json({ error: 'Failed to create sample posts' }, 500);
  }
});

Deno.serve(app.fetch);