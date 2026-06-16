const users = [

{
  id: "user1",

  label: "Khidmat",

  progress: 95,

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

  label: "Kunal Sharma",

  progress: 85,

  type: "user",

  children: [

    {
      id: "app3",

      label: "SAP",

      type: "application",

      children: [

        {
          id: "role2",

          label: "Finance Role",

          type: "role",

          children: [

            {
              id: "perm3",

              label: "Approve Access",

              type: "permission"
            },

            {
              id: "perm4",

              label: "Report Access",

              type: "permission"
            }

          ]
        }

      ]
    }

  ]
},

{
  id: "user3",

  label: "Rohit Gupta",

  progress: 100,

  type: "user",

  children: [

    {
      id: "app4",

      label: "ServiceNow",

      type: "application",

      children: [

        {
          id: "role3",

          label: "Support Role",

          type: "role",

          children: [

            {
              id: "perm5",

              label: "Ticket Access",

              type: "permission"
            },

            {
              id: "perm6",

              label: "Update Access",

              type: "permission"
            }

          ]
        }

      ]
    }

  ]
},

{
  id: "user4",

  label: "Arjun Sharma",

  progress: 60,

  type: "user",

  children: [

    {
      id: "app5",

      label: "Workday",

      type: "application",

      children: [

        {
          id: "role4",

          label: "HR Role",

          type: "role",

          children: [

            {
              id: "perm7",

              label: "Employee Data",

              type: "permission"
            }

          ]
        }

      ]
    }

  ]
},

{
  id: "user5",

  label: "Priya Verma",

  progress: 75,

  type: "user",

  children: [

    {
      id: "app6",

      label: "Jira",

      type: "application",

      children: [

        {
          id: "role5",

          label: "Developer Role",

          type: "role",

          children: [

            {
              id: "perm8",

              label: "Create Ticket",

              type: "permission"
            },

            {
              id: "perm9",

              label: "Edit Ticket",

              type: "permission"
            }

          ]
        }

      ]
    }

  ]
},

{
  id: "user6",

  label: "Ananya Gupta",

  progress: 40,

  type: "user",

  children: [

    {
      id: "app7",

      label: "Confluence",

      type: "application"
    },

    {
      id: "app8",

      label: "Jira",

      type: "application"
    }

  ]
},

{
  id: "user7",

  label: "Rahul Mehta",

  progress: 55,

  type: "user",

  children: [

    {
      id: "app9",

      label: "Oracle",

      type: "application"
    }

  ]
},

{
  id: "user8",

  label: "Sneha Kapoor",

  progress: 90,

  type: "user",

  children: [

    {
      id: "app10",

      label: "Salesforce",

      type: "application"
    },

    {
      id: "app11",

      label: "Workday",

      type: "application"
    }

  ]
},

{
  id: "user9",

  label: "Aman Singh",

  progress: 35,

  type: "user",

  children: [

    {
      id: "app12",

      label: "SAP",

      type: "application"
    }

  ]
},

{
  id: "user10",

  label: "Neha Joshi",

  progress: 100,

  type: "user",

  children: [

    {
      id: "app13",

      label: "ServiceNow",

      type: "application",

      children: [

        {
          id: "role6",

          label: "Manager Role",

          type: "role",

          children: [

            {
              id: "perm10",

              label: "Approve Request",

              type: "permission"
            },

            {
              id: "perm11",

              label: "View Reports",

              type: "permission"
            }

          ]
        }

      ]
    }

  ]
}

];

export default users;