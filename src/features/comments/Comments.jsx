import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addcomment, addReply } from './commentsSlice';

const CommentItem = ({ comment, depth = 0 }) => {
    const [isReplying, setIsReplying] = useState(false);
    const [replyMsg, setReplyMsg] = useState("");
    const dispatch = useDispatch();

    const handleAddReply = () => {
        if (replyMsg.trim()) {
            dispatch(addReply({ parentId: comment.id, msg: replyMsg }));
            setReplyMsg("");
            setIsReplying(false);
        }
    };

    return (
        <div style={{ 
            marginLeft: depth > 0 ? '20px' : '0', 
            marginTop: '10px',
            borderLeft: depth > 0 ? '2px solid #ddd' : 'none',
            paddingLeft: depth > 0 ? '10px' : '0'
        }}>
            <div style={{ padding: '10px', background: depth === 0 ? '#f9f9f9' : 'transparent', borderRadius: '4px' }}>
                <b style={{ fontSize: depth === 0 ? '1.1em' : '1em' }}>{comment.msg}</b>
                <button 
                    style={{ marginLeft: '10px', fontSize: '0.8em' }} 
                    onClick={() => setIsReplying(!isReplying)}
                >
                    {isReplying ? 'Cancel' : 'Reply'}
                </button>

                {isReplying && (
                    <div style={{ marginTop: '5px' }}>
                        <input 
                            type="text" 
                            value={replyMsg}
                            onChange={(e) => setReplyMsg(e.target.value)}
                            placeholder="Write a reply..."
                            autoFocus
                        />
                        <button onClick={handleAddReply}>Send Reply</button>
                    </div>
                )}
            </div>

            {comment.replies && comment.replies.length > 0 && (
                <div className="replies-container">
                    {comment.replies.map((reply) => (
                        <CommentItem key={reply.id} comment={reply} depth={depth + 1} />
                    ))}
                </div>
            )}
        </div>
    );
};

function Comments() {
    const [ncmt, setCmt] = useState("");
    const { comments } = useSelector((state) => state.commentReducer);
    // console.log(comments);
    const dispatch = useDispatch();

    const handleAddComment = () => {
        if (ncmt.trim()) {
            dispatch(addcomment(ncmt));
            setCmt("");
        }
    };

    return (
        <div className="mybox" style={{ padding: '20px' }}>
            <h1>Comments Section</h1>
            <div style={{ marginBottom: '20px' }}>
                <input 
                    type='text' 
                    value={ncmt}
                    onChange={(ev) => setCmt(ev.target.value)} 
                    placeholder="Add a new comment..."
                    style={{ padding: '8px', width: '250px' }}
                />
                <button onClick={handleAddComment} style={{ padding: '8px 15px' }}>Send</button>
            </div>
            
            <div>
                {comments.map((c) => (
                    <CommentItem key={c.id} comment={c} />
                ))}
            </div>
        </div>
    );
}

export default Comments;