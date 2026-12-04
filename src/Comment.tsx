function Comment(prop: any){
    const user = prop.user;
    const comment = prop.comment;
    return(
        <div className="bubble">
            {user}
            <p>{comment}</p>
        </div>

    )
}

export default Comment