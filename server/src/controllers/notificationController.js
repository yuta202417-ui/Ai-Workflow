import{list}from"../services/notificationService.js";import{success}from"../utils/apiResponse.js";export async function get(req,res){return success(res,await list(req.user.sub))}
