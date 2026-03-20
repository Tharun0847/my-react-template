import { useSelector, useDispatch} from 'react-redux';
import {like, dislike} from './likesdislikesSlice';

function Likesdislikes() {
    var { likes,dislikes } = useSelector((state)=>state.likedislikeReducer);
    var dispatch = useDispatch();
    return(
        <div className="mybox">
            <h1>Likes and Dislikes</h1>
            <button onClick={()=>{dispatch(like())}}>Like</button>{likes}
            <button onClick={()=>{dispatch(dislike())}}>Dislike</button>{dislikes}
        </div>
    )
}

export default Likesdislikes;