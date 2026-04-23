export const fetchWrapper = async ({
  url,
  options = {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  },
}: {
  url: string;
  options?: RequestInit;
}) => {
  const result = [];
  try {
    const response = await fetch(url, options);
    if (!response.ok) {
      const errorData = await response.json();
      //   throw new Error(errorData.message || "An error occurred");
      result[0] = null;
      result[1] = errorData.message || "An error occurred";
      return result;
    }
    const data = await response.json();
    result[0] = data;
    result[1] = null;
    return result;
  } catch (error) {
    console.error("Fetch error:", error);
    result[0] = null;
    result[1] =
      error instanceof Error ? error.message : "An unknown error occurred";
    return result;
  }
};
