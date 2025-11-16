document.addEventListener('DOMContentLoaded', () => {
    const blogForm = document.getElementById('blogForm');
    const successMessage = document.getElementById('successMessage');
    const postsContainer = document.getElementById('postsContainer');

    // Load all posts on page load
    loadPosts();

    // Create new post
    blogForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const title = document.getElementById('title').value;
        const author = document.getElementById('author').value;
        const content = document.getElementById('content').value;

        try {
            await axios.post('http://localhost:5000/api/blogs', { title, author, content });
            successMessage.textContent = 'Blog post created successfully!';
            blogForm.reset();
            loadPosts();
        } catch (error) {
            console.error('Error creating post:', error);
        }
    });

    // Load and display posts (collapsed by default)
    async function loadPosts() {
        try {
            const response = await axios.get('http://localhost:5000/api/blogs');
            postsContainer.innerHTML = '';
            response.data.forEach(post => {
                const postDiv = document.createElement('div');
                postDiv.classList.add('post');
                postDiv.innerHTML = `
                    <div class="post-header">
                        <h3>${post.title}</h3>
                        <span class="toggle">+</span>
                    </div>
                    <div class="post-content hidden">
                        <p>Author - ${post.author}</p>
                        <p>${post.content}</p>
                        <div class="comments">
                            <h4>Comments</h4>
                            <div id="comments-${post.id}"></div>
                            <form class="comment-form" data-post-id="${post.id}">
                                <input type="text" placeholder="Write a comment" required>
                                <button type="submit">➤</button>
                            </form>
                        </div>
                    </div>
                `;
                postsContainer.prepend(postDiv); // Latest post at top

                // Toggle expand/collapse
                const header = postDiv.querySelector('.post-header');
                const toggle = postDiv.querySelector('.toggle');
                const contentDiv = postDiv.querySelector('.post-content');
                header.addEventListener('click', () => {
                    contentDiv.classList.toggle('hidden');
                    toggle.textContent = contentDiv.classList.contains('hidden') ? '+' : '-';
                    if (!contentDiv.classList.contains('hidden')) {
                        loadComments(post.id); // Load comments only when expanded
                    }
                });

                // Add comment submit listener
                const commentForm = postDiv.querySelector('.comment-form');
                commentForm.addEventListener('submit', async (e) => {
                    e.preventDefault();
                    const commentInput = commentForm.querySelector('input');
                    const content = commentInput.value;
                    try {
                        await axios.post('http://localhost:5000/api/comments', { postId: post.id, content });
                        commentInput.value = '';
                        loadComments(post.id);
                    } catch (error) {
                        console.error('Error adding comment:', error);
                    }
                });
            });
        } catch (error) {
            console.error('Error loading posts:', error);
        }
    }

    // Load comments for a post
    async function loadComments(postId) {
        try {
            const response = await axios.get(`http://localhost:5000/api/comments/${postId}`);
            const commentsDiv = document.getElementById(`comments-${postId}`);
            commentsDiv.innerHTML = '';
            response.data.forEach(comment => {
                const commentP = document.createElement('p');
                commentP.classList.add('comment');
                commentP.innerHTML = `${comment.content} <span class="comment-delete" data-comment-id="${comment.id}">Delete</span>`;
                commentsDiv.appendChild(commentP);

                // Delete comment listener
                const deleteSpan = commentP.querySelector('.comment-delete');
                deleteSpan.addEventListener('click', async () => {
                    try {
                        await axios.delete(`http://localhost:5000/api/comments/${comment.id}`);
                        loadComments(postId);
                    } catch (error) {
                        console.error('Error deleting comment:', error);
                    }
                });
            });
        } catch (error) {
            console.error('Error loading comments:', error);
        }
    }
});