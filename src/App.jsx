import { useState } from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import './App.css'
import FetchPosts from './components/FetchPosts'
import AxiosPosts from './components/AxiosPosts'
import PostForm from './components/PostForm'
import PostManager from './components/PostManager'

function App() {
  return (
    <>
    <BrowserRouter>
    <nav>
      <h1>Titulo do Menu</h1>
      <div>
        <Link to="/">Início</Link>{' | '}
          <Link to="/fetch-posts">Fetch Posts</Link>{' | '}
          <Link to="/axios-posts">Axios Posts</Link>{' | '}
          <Link to="/post-manager">Gerenciador</Link>
      </div>
    </nav>
    <Routes>
      <Route path="/" element={<h2>Bem-vindo! Escolha uma opção no menu.</h2>} />
        <Route path="/fetch-posts" element={<FetchPosts />} />
        <Route path="/axios-posts" element={<AxiosPosts />} />
        <Route path="/post-manager" element={<PostManager />} />
        <Route path="*" element={<h2>Página não encontrada</h2>} />
    </Routes>
    </BrowserRouter>
    
    </>
  )
}

export default App
