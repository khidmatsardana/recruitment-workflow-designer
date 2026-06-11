const users = [
  {
    id: "user1",
    label: "Khidmat",
    type: "user",
    children: [
      {
        id: "app1",
        label: "Oracle",
        type: "application",
        children: [
          {
            id: "role1",
            label: "Admin Role",
            type: "role",
            children: [
              {
                id: "perm1",
                label: "Read Access",
                type: "permission"
              },
              {
                id: "perm2",
                label: "Write Access",
                type: "permission"
              }
            ]
          }
        ]
      },
      {
        id: "app2",
        label: "Salesforce",
        type: "application"
      }
    ]
  },

  {
    id: "user2",
    label: "Kunal",
    type: "user",
    children: [
      {
        id: "app3",
        label: "Oracle",
        type: "application"
      }
    ]
  },

  {
    id: "user3",
    label: "Rohit",
    type: "user"
  }
];

export default users;