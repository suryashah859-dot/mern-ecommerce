import mongoose from 'mongoose';
const schema=new mongoose.Schema({name:{type:String,required:true,trim:true,maxlength:140},description:{type:String,required:true,maxlength:2000},price:{type:Number,required:true,min:0},image:{type:String,default:''},category:{type:String,default:'General'},brand:{type:String,default:'Forma'},countInStock:{type:Number,default:0,min:0}},{timestamps:true});
export default mongoose.model('Product',schema);
