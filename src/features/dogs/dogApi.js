import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const dogApi = createApi({
  reducerPath: "dogApi",
  baseQuery: fetchBaseQuery({ baseUrl: "https://dog.ceo/api/" }),
  endpoints: (builder) => ({
    getRandomDog: builder.query({
      query: () => "breeds/image/random",
    }),
  }),
});

export const { useGetRandomDogQuery } = dogApi;
