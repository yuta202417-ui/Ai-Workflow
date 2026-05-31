import mongoose from "mongoose";
const schema=new mongoose.Schema({owner:{type:String,required:true,index:true},provider:{type:String,enum:["gmail","slack","discord","google-sheets","openrouter","gemini"],required:true},connected:{type:Boolean,default:false},enabled:{type:Boolean,default:true},scopes:[String],accessTokenEncrypted:String,refreshTokenEncrypted:String,expiresAt:Date,lastError:String,config:{type:mongoose.Schema.Types.Mixed,default:{}}},{timestamps:true});
schema.index({owner:1,provider:1},{unique:true}); export const Integration=mongoose.model("Integration",schema);
