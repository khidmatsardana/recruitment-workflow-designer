import { useState } from "react";

import users from "../data/users";

function Sidebar({ loadUser }) {

  const [search, setSearch] = useState("");

  const filteredUsers = users.filter(

    (user) =>

      user.label

        .toLowerCase()

        .includes(

          search.toLowerCase()

        )

  );

  const resetSearch = () => {

    setSearch("");

  };

  return (

    <div className="sidebar">

      <div className="user-list-title">

        User List

      </div>

      <div className="search-row">

        <input

          className="search-box"

          type="text"

          placeholder="Search User List"

          value={search}

          onChange={(e) =>

            setSearch(

              e.target.value

            )

          }

        />

        <button>

          Search

        </button>

        <button

          onClick={resetSearch}

        >

          Reset

        </button>

      </div>

      <div className="user-list">

        {

          filteredUsers.map(

            (user) => (

              <div

                key={user.id}

                className="user-row"

                onClick={() =>

                  loadUser(user)

                }

              >

<div className="user-top">

  <div className="user-name">

    {user.label}

  </div>

  <div className="user-status">

    <div className="user-percent">

      {user.progress}%

    </div>

<div className="progress-container">

  <div

    className="progress-bar"

    style={{

      width: `${user.progress}%`

    }}

  />

</div>

  </div>

</div>
              </div>

            )

          )

        }

      </div>

    </div>

  );
}

export default Sidebar;