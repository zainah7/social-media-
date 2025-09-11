# API Testing Guide

## Start the Server
```bash
npm run dev
```

## 1. Test Users

### Create User
```
POST http://localhost:3000/users
Content-Type: application/json

{
  "firstname": "John",
  "lastname": "Doe",
  "email": "john@example.com",
  "avatar": "https://example.com/avatar.jpg",
  "address": {
    "houseNumber": "123",
    "streetAddress": "Main St",
    "city": "New York",
    "state": "NY"
  }
}
```

### Get All Users
```
GET http://localhost:3000/users
```

### Get Single User
```
GET http://localhost:3000/users/1
```

### Update User
```
PUT http://localhost:3000/users/1
Content-Type: application/json

{
  "firstname": "Jane",
  "email": "jane@example.com"
}
```

### Delete User
```
DELETE http://localhost:3000/users/1
```

## 2. Test Posts

### Create Post
```
POST http://localhost:3000/posts
Content-Type: application/json

{
  "userId": 1,
  "title": "My First Post",
  "content": "This is my first post!",
  "pictures": [
    "https://picsum.photos/400/300?random=1",
    "https://picsum.photos/400/300?random=2"
  ]
}
```

### Get All Posts
```
GET http://localhost:3000/posts
```

### Get Single Post
```
GET http://localhost:3000/posts/1
```

### Get User's Posts
```
GET http://localhost:3000/posts/user/1
```

### Update Post
```
PUT http://localhost:3000/posts/1
Content-Type: application/json

{
  "title": "Updated Title",
  "content": "Updated content"
}
```

### Delete Post
```
DELETE http://localhost:3000/posts/1
```

## 3. Test Comments

### Add Comment to Post
```
POST http://localhost:3000/posts/1/comments
Content-Type: application/json

{
  "userId": 2,
  "comment": "Great post!"
}
```

### Get Post Comments
```
GET http://localhost:3000/posts/1/comments
```

### Delete Comment
```
DELETE http://localhost:3000/comments/1
```

## 4. Test Likes

### Like a Post
```
POST http://localhost:3000/posts/1/likes
Content-Type: application/json

{
  "userId": 2
}
```

### Unlike a Post (same request)
```
POST http://localhost:3000/posts/1/likes
Content-Type: application/json

{
  "userId": 2
}
```

### Like a Comment
```
POST http://localhost:3000/comments/1/likes
Content-Type: application/json

{
  "userId": 2
}
```

## Testing Order
1. Create 2-3 users first
2. Create posts using those user IDs
3. Add comments to posts
4. Like posts and comments
5. Test getting data (users, posts, comments)