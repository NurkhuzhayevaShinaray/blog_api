const blogForm = document.getElementById('blogForm');
const blogList = document.getElementById('blogList');

async function fetchBlogs() {
    try {
        const response = await fetch('/api/blogs/getall');
        const blogs = await response.json();
        
        blogList.innerHTML = '';
        
        
        if (!Array.isArray(blogs) || blogs.length === 0) {
            blogList.innerHTML = '<p style="text-align:center; color:#7f8c8d;">No blog posts available yet.</p>';
            return;
        }

        blogs.forEach(blog => {
            const card = document.createElement('div');
            card.className = 'blog-card';
            card.innerHTML = `
                <h3>${blog.title}</h3>
                <small>By ${blog.author} • ${new Date(blog.createdAt).toLocaleDateString()}</small>
                <p>${blog.body}</p>
                <button class="btn-delete" onclick="deleteBlog('${blog._id}')">Delete</button>
            `;
            blogList.appendChild(card);
        });
    } catch (error) {
        console.error("Error fetching blogs:", error);
    }
}

blogForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const title = document.getElementById('title').value;
    const author = document.getElementById('author').value || "Anonymous";
    const body = document.getElementById('body').value;

    try {
        const response = await fetch('/api/blogs/create', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ title, author, body })
        });

        if (response.ok) {
            blogForm.reset();
            fetchBlogs();
        } else {
            alert("Error: Title and Body are required.");
        }
    } catch (error) {
        console.error("Error creating blog:", error);
    }
});


async function deleteBlog(id) {
    if (confirm("Are you sure you want to delete this post?")) {
        try {
            await fetch(`/api/blogs/delete/${id}`, { method: 'DELETE' });
            fetchBlogs(); 
        } catch (error) {
            console.error("Error deleting blog:", error);
        }
    }
}

fetchBlogs();