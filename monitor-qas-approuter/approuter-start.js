const approuter = requires('@sap/app');

var ar = approuter();
ar.beforeRequestHandler.use('/logoutJL', function(req,res,next){
    if(!req.user){
        res.statusCode = 403;
        res.end(`Missing JWT Token`)
    }else{
        var oAuthorization = JSON.parse(req._passport.session.user);
        req.logout();
        res.session.destroy();
        req._passport.destroy();
        next();
    }
});
ar.start();
