userslist=[
    {
      "username": "john_doe",
      "password": "Password@123",
      "email": "john.doe@example.com",
      "phoneNumber": "9876543210"
    },
    {
      "username": "samreen_md",
      "password": "Samreen#2025",
      "email": "samreen.md@example.com",
      "phoneNumber": "9123456789"
    },
    {
      "username": "alex_smith",
      "password": "Alex*Pass321",
      "email": "alex.smith@example.com",
      "phoneNumber": "9988776655"
    }
]
function getusers(){
    return userslist;
}
exports.get=getusers;