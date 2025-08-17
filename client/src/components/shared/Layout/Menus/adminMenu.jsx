import { FaBoxes, FaDailymotion, FaHandHoldingHeart, FaHospital } from "react-icons/fa";

export const adminMenu = [
  {
    val:'admin',
    name: 'Organization-details',
    path: "/org-det",
    icon: <FaBoxes />
  },
  {
    val:'admin',
    name: "Donor-List",
    path: '/donar-list',
    icon: <FaHandHoldingHeart />
  },
  {
    val:'admin',
    name: "Hospital-List",
    path: "/hospital-list",
    icon: <FaHospital />
  },
  {
    val:'admin',
    name:"About",
    path:"/about",
  }
];
