import { FaBoxes, FaDailymotion, FaHandHoldingHeart, FaHospital } from "react-icons/fa";

export const userMenu = [
  {
    name: 'Inventory',
    path: "/",
    icon: <FaBoxes />
  },
  {
    name: "Donor/ORG Deatils",
    path: '/donar',
    icon: <FaHandHoldingHeart />
  },
  {
    name: "Hospital",
    path: "/hospital",
    icon: <FaHospital />
  },
  {
    name:"Admin",
    path:"/admin",
    icon:<FaDailymotion/>
  }
];
