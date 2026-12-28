import { useParams } from "react-router";
import posts from "json/post.json";
import PostModelo from "componentes/PostModelo";
import ReactMarkdown from "react-markdown";
import './Post.css'

export default function Post(){
    const parametros = useParams();

    const post = posts.find((post) =>{
        return post.id === Number(parametros.id);
    })

    return (
       <PostModelo 
            fotoCapa={`/assets/post/${post.id}/capa.png`}
            titulo={post.titulo}
        >
            <div className="post-markdown-container">
                <ReactMarkdown>
                    {post.texto}
                </ReactMarkdown>
            </div> 
        </PostModelo>
    )
}