const Sidebar=({onSetDarkTheme,darkTheme})=>{
    const handelDarkTheme=()=>{
    onSetDarkTheme()
    }
    let theme = darkTheme    ? "Dark Theme" : "Light Theme";
    return( 
    <div className="w-64 h-screen bg-zinc-600 dark:bg-gray-900 text-white  dark:border-r border-gray-700 ">
        <ul className="pl-8 m-4 cursor-pointer ">
            <li className="mt-6 ">Sales Overview</li>
            <li className="mt-6 ">Stores</li>
            <li className="mt-6 ">Settings</li>
            <li className="mt-6 ">Notifications</li>
            <li className="mt-6 " onClick={handelDarkTheme}> {theme}</li>
        </ul>
    </div>
    )
}

export default Sidebar;