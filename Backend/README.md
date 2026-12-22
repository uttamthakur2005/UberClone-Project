# Backend API

## Register a user

Creates a user account, hashes the supplied password, and returns the created user and an authentication token.

| Property | Value |
|---|---|
| Method | `POST` |
| Endpoint | `/users/register` |
| Local URL | `http://localhost:8000/users/register` |
| Content-Type | `application/json` |

### Request body

Send a JSON object with the following fields:

| Field | Required | Requirements |
|---|---|---|
| `fullname.firstName` | Yes | At least 3 characters |
| `fullname.lastName` | No | If provided, at least 3 characters |
| `email` | Yes | Must be a valid email address |
| `password` | Yes | At least 6 characters |

Example:

```json
{
  "fullname": {
    "firstName": "Ada",
    "lastName": "Lovelace"
  },
  "email": "ada@example.com",
  "password": "secure-password"
}
```

### Responses

#### `201 Created`

The account was created successfully. Example response:

```json
{
  "message": "User registered successfully",
  "user": {
    "_id": "673a1b2c3d4e5f6789012345",
    "fullname": {
      "firstName": "Ada",
      "lastName": "Lovelace"
    },
    "email": "ada@example.com",
    "password": "<bcrypt-hash>",
    "__v": 0
  },
  "createdAt": "2026-11-07T06:45:00.000Z",
  "updatedAt": "2026-11-07T06:45:00.000Z",
  "token": "<authentication-token>"
}
```

The current implementation returns the created user document. Its password is hashed before storage, but the created document may include that hash in the response; avoid exposing password hashes in a production API.

#### `400 Bad Request`

One or more request fields failed validation. The response contains an `errors` array with validation details:

```json
{
  "errors": [
    {
      "type": "field",
      "msg": "Invalid email",
      "path": "email",
      "location": "body"
    }
  ]
}
```

## Log in a user

Authenticates an existing user using their email and password. On success, returns the user profile and an authentication token.

| Property | Value |
|---|---|
| Method | `POST` |
| Endpoint | `/users/login` |
| Local URL | `http://localhost:8000/users/login` |
| Content-Type | `application/json` |

### Request body

Both fields are required. The email must be valid, and the password must be at least 6 characters.

```json
{
  "email": "ada@example.com",
  "password": "secure-password"
}
```

### Responses

#### `200 OK`

The credentials are valid. Example response:

```json
{
  "message": "User logged in Successfully",
  "user": {
    "_id": "673a1b2c3d4e5f6789012345",
    "fullname": {
      "firstName": "Ada",
      "lastName": "Lovelace"
    },
    "email": "ada@example.com"
  },
  "token": "<authentication-token>"
}
```

##### `400 Bad Request`

The email or password does not meet the request validation rules. The response contains an `errors` array with validation details, as shown in the registration endpoint's `400 Bad Request` example.

##### `401 Unauthorized`

The email is not registered, or the password does not match. The same response is returned for either case:

```json
{
  "message": "Invalid email or password"
}
```

## Get the current user's profile

Returns the profile for the authenticated user.

| Property | Value |
|---|---|
| Method | `GET` |
| Endpoint | `/users/profile` |
| Local URL | `http://localhost:8000/users/profile` |

### Authentication

Send the JWT in the `token` cookie or as a Bearer token in the `Authorization` header:

```http
Authorization: Bearer <authentication-token>
```

Tokens expire 24 hours after they are issued.

### Responses

#### `200 OK`

Returns the authenticated user's Mongoose document. Example:

```json
{
  "_id": "673a1b2c3d4e5f6789012345",
  "fullname": {
    "firstName": "Ada",
    "lastName": "Lovelace"
  },
  "email": "ada@example.com",
  "createdAt": "2026-11-07T06:45:00.000Z",
  "updatedAt": "2026-11-07T06:45:00.000Z",
  "__v": 0
}
```

#### `401 Unauthorized`

The token is missing, invalid, or expired:

```json
{
  "message": "Unauthorized"
}
```

## Log out a user

Clears the authentication cookie and stores the current token in the token blacklist.

| Property | Value |
|---|---|
| Method | `GET` |
| Endpoint | `/users/logout` |
| Local URL | `http://localhost:8000/users/logout` |

### Authentication

Send the JWT in the `token` cookie. Although the authentication middleware also accepts a Bearer token, the logout handler currently reads the token from the cookie (or a nonstandard `authentication` header), so cookie authentication is required for logout to complete successfully.

### Responses

#### `200 OK`

The cookie is cleared and the token is stored in the blacklist:

```json
{
  "message": "User Logged out"
}
```

#### `401 Unauthorized`

The token is missing, invalid, expired, or blacklisted. The response message is `Unauthorized` or `Unauthorized, token blacklisted`.

> **Implementation note:** The authentication middleware currently checks the user collection rather than the token blacklist collection. As a result, adding a token to the blacklist during logout does not currently make subsequent authenticated requests reject it.

## Captain routes

### Register a captain

Creates a captain account and vehicle record, hashes the password, and returns the captain document and a JWT.

| Property | Value |
|---|---|
| Method | `POST` |
| Endpoint | `/captains/register` |
| Local URL | `http://localhost:8000/captains/register` |
| Content-Type | `application/json` |

#### Request body

| Field | Required | Requirements |
|---|---|---|
| `fullname.firstName` | Yes | At least 3 characters |
| `fullname.lastName` | No | If provided, at least 3 characters |
| `email` | Yes | Must be a valid, unique email address |
| `password` | Yes | At least 6 characters |
| `vehicle.color` | Yes | At least 3 characters |
| `vehicle.plate` | Yes | At least 3 characters |
| `vehicle.capacity` | Yes | Integer greater than or equal to 1 |
| `vehicle.vehicleType` | Yes | `car`, `bike`, or `auto` |

Example:

```json
{
  "fullname": {
    "firstName": "Alex",
    "lastName": "Morgan"
  },
  "email": "alex@example.com",
  "password": "secure-password",
  "vehicle": {
    "color": "blue",
    "plate": "ABC123",
    "capacity": 4,
    "vehicleType": "car"
  }
}
```

#### Responses

##### `200 OK`

The captain was created. The returned JWT expires after 24 hours.

```json
{
  "token": "<authentication-token>",
  "captain": {
    "_id": "673a1b2c3d4e5f6789012345",
    "fullname": {
      "firstName": "Alex",
      "lastName": "Morgan"
    },
    "email": "alex@example.com",
    "status": "inactive",
    "vehicle": {
      "color": "blue",
      "plate": "ABC123"
    },
    "capacity": 4,
    "vehicleType": "car"
  }
}
```

The current registration controller returns the created captain document, which includes the stored password hash. Do not expose password hashes in a production response.

##### `400 Bad Request`

One or more request fields failed validation. The response includes an `errors` array with validation details.

##### `401 Unauthorized`

A captain with the submitted email already exists:

```json
{
  "message": "Captain Already exists"
}
```

### Log in a captain

Authenticates a captain using email and password. On success, sets a `token` cookie and returns a JWT.

| Property | Value |
|---|---|
| Method | `POST` |
| Endpoint | `/captains/login` |
| Local URL | `http://localhost:8000/captains/login` |
| Content-Type | `application/json` |

#### Request body

Both fields are required. The email must be valid, and the password must be at least 6 characters.

```json
{
  "email": "alex@example.com",
  "password": "secure-password"
}
```

#### Responses

##### `200 OK`

The credentials are valid. The JWT expires after 24 hours.

```json
{
  "message": "Logged in Successfully",
  "captain": {
    "_id": "673a1b2c3d4e5f6789012345",
    "fullname": {
      "firstName": "Alex",
      "lastName": "Morgan"
    },
    "email": "alex@example.com"
  },
  "token": "<authentication-token>"
}
```

The current login controller explicitly selects the password field before returning the captain document, so its response may also contain the stored password hash. Do not expose password hashes in a production response.

##### `400 Bad Request`

The email or password does not meet the request validation rules. The response includes an `errors` array.

##### `401 Unauthorized`

The email is not registered, or the password does not match:

```json
{
  "message": "Invalid email or password"
}
```

### Get the captain profile

Returns the profile for the authenticated captain.

| Property | Value |
|---|---|
| Method | `GET` |
| Endpoint | `/captains/profile` |
| Local URL | `http://localhost:8000/captains/profile` |

#### Authentication

Send the JWT in the `token` cookie or as a Bearer token in the `Authorization` header:

```http
Authorization: Bearer <authentication-token>
```

#### Responses

##### `200 OK`

Returns the current captain under the `captain` property:

```json
{
  "captain": {
    "_id": "673a1b2c3d4e5f6789012345",
    "fullname": {
      "firstName": "Alex",
      "lastName": "Morgan"
    },
    "email": "alex@example.com",
    "status": "inactive",
    "vehicle": {
      "color": "blue",
      "plate": "ABC123"
    },
    "capacity": 4,
    "vehicleType": "car"
  }
}
```

##### `401 Unauthorized`

The token is missing, invalid, expired, or blacklisted.

##### `404 Not Found`

The JWT is valid, but no captain exists for its subject:

```json
{
  "message": "Captain not found"
}
```

### Log out a captain

Adds the provided JWT to the blacklist and clears the `token` cookie. Blacklisted tokens expire from the blacklist after 24 hours.

| Property | Value |
|---|---|
| Method | `GET` |
| Endpoint | `/captains/logout` |
| Local URL | `http://localhost:8000/captains/logout` |

#### Authentication

Provide the JWT in the `token` cookie or as a Bearer token in the `Authorization` header. The logout route does not use authentication middleware; it only checks that a token was supplied.

#### Responses

##### `200 OK`

```json
{
  "message": "Logout Successfully"
}
```

##### `400 Bad Request`

No token was provided:

```json
{
  "message": "Token not found"
}
```
