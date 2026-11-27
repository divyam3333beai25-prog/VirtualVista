import { useDispatch, useSelector } from "react-redux";

// Custom hooks to encapsulate standard react-redux hooks with cleaner syntax
export const useAppDispatch = () => useDispatch();
export const useAppSelector = useSelector;
