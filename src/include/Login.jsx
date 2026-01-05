

const Login = () => {
  return (
    <div className="id">
      <form>
       
        <label For="username">Username</label>
        <input type="text" name="username" placeholder="Write your name" /><br />
        <label For="password">Password</label>
        <input type="password" name="password" placeholder="Write your password" />
        <br />

        <input type="button" name="save" value="Login" />
      </form>
    </div>
  );
};
 
export default Login;
                