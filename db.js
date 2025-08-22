const User = new Schema({
  email: {
    type: String,
    required: true,
    unique: true 
  },
  password: {
    type: String,
    required: true
  },
  name: String
});

const Todo = new Schema({
    title: String,
    done: Boolean,
    userId:ObjectId
})
const UserModel = mongoose.model('users',User);
const TodoModel = mongoose.model('todos',Todo);
module.exports ={
    UserModel:UserModel,
    TodoModel:TodoModel
}