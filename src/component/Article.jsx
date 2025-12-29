import { useContext } from "react"
import { GlobalContext } from "../context"

const ArtikelStatus = ({ isNew }) => {
    return isNew ? <span>- Baru</span> : <span>- Lama</span>
}
// const ArtikelStatus2 = ({ isNew }) => {
//     return isNew ? <span>- Baru</span> : <span>- Lama</span>
// }
function Article(props) {
    const user = useContext(GlobalContext)

    return (
        <>
            <h3>{props.title}</h3>
            <small>
                Date : {props.date}, tags: {props.tags.join(", ")} {" "} 
                <ArtikelStatus isNew={props.isNew}/>
            </small>
            <div>
                <span>Ditulis Oleh {user.username} </span>
            </div>
        </>
    )
}
export default Article