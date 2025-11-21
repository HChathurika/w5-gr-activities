const apiUrl = "http://localhost:3001/api/blogs";

const blogId = "691aefb90fbb587340739b22"

//v1
const deleteBlog = async (blogId) => {



  const response = await fetch(`${apiUrl}/${blogId}`, {
    method: "DELETE",
  });
  console.log("Blog deleted successfully");
};






deleteBlog(blogId);

//v2

// const deleteBlog = async (blogId) => {
//     try {
//         const response = await fetch(`${apiUrl}/${blogId}`, {
//             method: 'DELETE',
//         });

//         if (!response.ok) {
//             throw new Error('Failed to delete the blog');
//         }

//         console.log('Blog deleted successfully');
//     } catch (error) {
//         console.error('Error:', error);
//     }
// };

// deleteBlog(blogId)
