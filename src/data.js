export const API_KEY = "AIzaSyCNzDCuo8KF6rq3OoFJwgqn8M-kpZKk_dY";   

export const value_converter = (value) => {
    if(value>=1000000)
    {
        return Math.floor(value/1000000)+"M";
    }
    else if(value>=1000)
    {
        return Math.floor(value/1000)+"K";
    }
    else
    {
        return value;
    }
}