const Registration=()=>
{
    return(
<div className="pp">
    <label for="first name">first name</label><br></br>
    <input type="text"name="first name" placeholder="write your firstname" /><br></br>
    <label for="last name">last name</label><br></br>
    <input type="text"name="last name" placeholder="write your lastname" /><br></br>
    <label for="age">age</label><br></br>
    <input type="number "name="age" placeholder="write your age" /><br></br>
    <label for="username">username</label><br></br>
    <input type="text"name="username" placeholder="write your username" /><br></br>
    <label for="password">password</label><br></br>
    <input type="password"name="password" placeholder="write your password" /><br></br>
    <input type="submit"name="send" value="submit" />

</div>
    )
}
export default Registration;