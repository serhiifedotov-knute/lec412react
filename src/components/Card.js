function Card({imageUrl, name, mark}){
    return(
        <div>
            <div style={{background:'grey'}}>
                <img width={200} src={imageUrl}></img>
                <p>
                   <strong> {name}</strong>
                </p>
                <p>
                    {mark}
                </p>
            </div>
        </div>
    )
}

export default Card;