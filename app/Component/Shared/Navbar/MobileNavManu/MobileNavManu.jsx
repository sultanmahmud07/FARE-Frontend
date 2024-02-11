import NavLink from "../NavLink";

const MobileNavManu = ({ navData, setNavToggle }) => {
  return (
    <div className={`md:hidden fixed bottom-[-1px] py-1 left-0 right-0  w-full  transition-all duration-300 bg-white`}>
      <ul className="nav_manu  grid grid-cols-3 gap-3 px-1">
        {navData.map(({ path, title, icon }) => (
          <li key={path} className="w-full flex items-center  justify-center">
            <NavLink
              onClick={() => setNavToggle(false)}
              href={path}
              activeClassName="nav_active bg-secondary"
              exact={path === "/"}
              className="flex flex-col justify-center text-xs bg-[#F3FDFD] font-semibold items-center   text-[#656565] h-14 w-14 rounded-full shadow-md uppercase"
            >
              <span className="text-base"> {icon}</span>
              {title}
            </NavLink>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default MobileNavManu;
