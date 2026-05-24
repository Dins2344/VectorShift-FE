const BASE_URL = "http://localhost:8000";

export const apiClient = async ({
  endpoint,
  method = "GET",
  body,
  headers = {},
}) => {
  try {
    const response = await fetch(
      `${BASE_URL}${endpoint}`,
      {
        method,
        headers: {
          "Content-Type": "application/json",
          ...headers,
        },
        body: body
          ? body
          : undefined,
      }
    );

    return response.json();

  } catch (error) {
    console.error(error);
    throw error;
  }
};