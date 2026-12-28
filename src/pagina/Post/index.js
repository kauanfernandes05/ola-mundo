import { useParams } from "react-router";
import posts from "json/post.json";
import PostModelo from "componentes/PostModelo";
import ReactMarkdown from "react-markdown";
import styles from './Post.module.css'
import NaoEncontrada from "pagina/NaoEncontrada";

export default function Post(){
    const parametros = useParams();

    const post = posts.find((post) =>{
        return post.id === Number(parametros.id);
    })

    if(!post){
        return <NaoEncontrada />
    }

    return (
       <PostModelo 
            fotoCapa={`/assets/post/${post.id}/capa.png`}
            titulo={post.titulo}
        >
            <div className={styles['post-markdown-container']}>
                <ReactMarkdown>
                    {post.texto}
                </ReactMarkdown>
            </div> 
        </PostModelo>
    )
}