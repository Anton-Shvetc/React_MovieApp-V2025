import axios from "axios";
import { Dispatch, SetStateAction } from "react";

export const fetchData = async <T>(
  url: string,
  setState: Dispatch<SetStateAction<T>>
) => {
  try {
    const response = await axios.get(url);
    console.log("test", response.data)
    setState(response.data);
  } catch (error) {
    console.error("Error fetching data:", error);
  }
};
