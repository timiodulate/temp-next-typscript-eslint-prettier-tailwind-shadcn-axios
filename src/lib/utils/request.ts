import axios from "axios";
import { useEffect, useState } from "react";

// handleHttpReq
export async function handleRequest(config: any, fallbackData?: any) {
  let isLoaded: boolean = false;
  let reqLoaded: boolean = false;
  let dataLoaded: boolean = false;

  let res: any = null;
  let noData = false;
  let finalData: any = fallbackData ? fallbackData : null;
  let message: string = "";

  let error: any = null;
  let errMessage: string = "";

  // await axios(config)
  // 	.then((res) => (items = res.data))
  // 	.catch((err) => {
  // 		error = err;
  // 	})
  // 	.then(() => (isLoaded = true));

  try {
    const { data: fetchedData } = await axios(config);

    let data;

    if (fetchedData) {
      res = fetchedData;
      data = fetchedData.data ? fetchedData.data : fetchedData;

      // console.log("res");
      // console.log(res);
      // console.log("data");
      // console.log(data);

      dataLoaded = true;

      if (
        data?.length == 0 ||
        JSON.stringify(data).includes("No record found")
      ) {
        noData = true;
        finalData = [];
      } else {
        // if (data is Arr and data.length > 0) {
        noData = false;
        finalData = data;
      }

      if (fetchedData?.message) {
        message = fetchedData?.message;
      } else if (fetchedData?.status) {
        message = fetchedData?.status.message
          ? fetchedData?.status.message
          : fetchedData?.status;
      }
    }
  } catch (err: any) {
    error = err;

    res = err;

    dataLoaded = false;
    finalData = null;

    finalData = err.response?.data;

    errMessage = err.response ? err.response.message : err.message;

    if (err.response?.message) {
      message = err.response?.message;
    } else if (err.response?.status) {
      message = err.response?.status.message
        ? err.response?.status.message
        : err.response?.status;
    }
  } finally {
    isLoaded = true;
  }

  // error?.message === "Network Error" && toast("No internet Connection");

  const checkResponse = () => {
    console.log("isLoaded");
    console.log(isLoaded);
    console.log("reqLoaded");
    console.log(reqLoaded);
    console.log("dataLoaded");
    console.log(dataLoaded);
    console.log("res");
    console.log(res);
    console.log("noData");
    console.log(noData);
    console.log("finalData");
    console.log(finalData);
    console.log("message");
    console.log(message);
    console.log("error");
    console.log(error);
    console.log("errMessage");
    console.log(errMessage);
  };

  const checkError = () => {
    // console.dir(error);
    // console.log(errMessage);
  };

  return {
    checkResponse,

    isLoaded,
    message,
    items: res,
    dataLoaded,
    noData,
    data: finalData,
    error,
    checkError,
    errMessage,
  };
}

export const useFetchState = (options?: { fetchedData?: any }) => {
  const [dataLoaded, setDataLoaded]: any = useState(false);
  const [noData, setNoData]: any = useState(false);
  const [filteredData, setFilteredData] = useState([]);

  useEffect(() => {
    // check if fetched data equals initial null value
    if (options?.fetchedData) {
      checkState(options?.fetchedData);
    }
  }, [options?.fetchedData]);

  const checkState = (data: any) => {
    let isLoaded = false;
    let isNoData = false;
    let finData = [];

    if (data === null) {
      isLoaded = false;
    } else {
      isLoaded = true;

      if (data?.length == 0) {
        isNoData = true;
        finData = [];
      } else if (data?.length > 0) {
        isNoData = false;
        finData = data;
      }
    }

    setDataLoaded(isLoaded);
    setNoData(isNoData);
    setFilteredData(finData);

    return { isLoaded, isNoData, finData };
  };

  // useEffect(() => {
  // 	setDataLoaded(true);
  // }, [filteredData]);

  const getFetchState = (data: any) => {
    // options.fetchedData = data;

    // console.log(data);

    const { isLoaded, isNoData, finData } = checkState(data);

    return {
      dataLoaded: isLoaded,
      noData: isNoData,
      filteredData: finData,
    };
  };

  return {
    dataLoaded,
    noData,
    filteredData,
    getFetchState,
  };
};
