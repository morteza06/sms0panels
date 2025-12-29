import axios from "axios";
import MockAdapter from "axios-mock-adapter";

const mock = new MockAdapter(axios, { delayResponse: 500 });

// Login
mock.onPost("/api/Identity/Login").reply(200, {
  isAuthSuccessful: true,
  errorMessage: null,
  userName: "4557870259",
  fullName: "Mehdi Jahangir",
  roles: ["User"], // یا ["Admin"] برای تست دسترسی
  access_Token: "mock-access-token",
  refresh_Token: "mock-refresh-token",
});

// Refresh Token
mock.onPost("/api/Token/refreshToken").reply(200, {
  access_Token: "new-mock-access-token",
  refresh_Token: "new-mock-refresh-token",
});

// Revoke Token
mock.onPost("/api/Token/revokeToken").reply(200);

// Authorize Method
mock.onGet("/api/User/AuthorizeMethod").reply(200, ["User"]); // ["Admin"] برای دسترسی
