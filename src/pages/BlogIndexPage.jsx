import { Link } from 'react-router-dom'
import { posts } from '../data'

function BlogIndexPage() {
  return(
    <div>
      <h1>Blog Index</h1>
      <ul>
        {posts.map(post => (
          <li key={post.id}>
            <Link to={"/posts/" + post.slug}>{post.title}</Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default BlogIndexPage