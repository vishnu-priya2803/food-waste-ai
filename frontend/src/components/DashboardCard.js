function DashboardCard({title,value}){

    return(

        <div
        style={{
            border:"1px solid gray",
            padding:"20px",
            borderRadius:"10px",
            width:"220px",
            textAlign:"center",
            margin:"15px"
        }}
        >

        <h3>{title}</h3>

        <h1>{value}</h1>

        </div>

    )

}

export default DashboardCard;