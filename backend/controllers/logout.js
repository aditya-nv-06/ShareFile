const Logout = (req,res) =>{
    const { username } = req.body;

    res.status(200).json({
        msg:"User Logged out"
    })
}

export {
    Logout
}