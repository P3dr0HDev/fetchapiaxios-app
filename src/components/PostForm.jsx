import { useState } from 'react'
import axios from 'axios'

// O pai usa `key` para recriar este componente ao trocar de post,
// então o estado inicial já vem correto (sem precisar de useEffect).
const PostForm = ({ post, onSuccess }) => {
  const [title, setTitle] = useState(post?.title ?? '')
  const [body, setBody] = useState(post?.body ?? '')

  const handleSubmit = async (event) => {
    event.preventDefault()
    const newPost = { title, body, userId: 1 } // userId fixo para exemplo
    try {
      if (post) {
        const response = await axios.put(
          `https://jsonplaceholder.typicode.com/posts/${post.id}`,
          { ...newPost, id: post.id }
        )
        onSuccess(response.data, 'update')
      } else {
        const response = await axios.post(
          'https://jsonplaceholder.typicode.com/posts',
          newPost
        )
        // A API sempre devolve id 101; usamos um id único local para o React
        onSuccess({ ...response.data, id: Date.now() }, 'add')
      }
      setTitle('')
      setBody('')
    } catch (error) {
      console.error('Erro ao enviar postagem:', error)
    }
  }

  const handleDelete = async () => {
    try {
      await axios.delete(`https://jsonplaceholder.typicode.com/posts/${post.id}`)
      onSuccess(post, 'delete')
    } catch (error) {
      console.error('Erro ao deletar postagem:', error)
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Título"
          required
        />
      </div>
      <div>
        <textarea
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder="Digite o Conteúdo..."
          required
        />
      </div>
      <button type="submit">{post ? 'Atualizar' : 'Adicionar'}</button>
      {post && (
        <button type="button" onClick={handleDelete}>
          Deletar
        </button>
      )}
    </form>
  )
}

export default PostForm