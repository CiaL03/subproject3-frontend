# Route design (Subproject 3)

## NavBar routes
| Route | React component | What it is |
|---|---|---|
| `/` | App | Homepage |
| `/about` | About | About page with info about the website |
<!-- | `/search` | Search |  | -->
<!-- | `/login` | Authenticator | Login | -->

## Login routes
| Route | React component | What it is |
|---|---|---|
| `/login` | LogIn |  |
| `/login/register` | Register |  |
| `/login/logout` | LogOut |  |
|  |  |  |

## User routes
| Route | React component | What it is |
|---|---|---|
| `/users/:uconst` | UserOverview | The logged in user |
| `/users/:uconst/edit-user` | EditUser | Where user can change their first- and lastname along with their email |
| `/users/:uconst/change-password` | ChangePassword | Where user can change their password |
| `/users/:uconst/bookmarks/titles` | BookmarkedTitles | A list of the user's bookmarked titles |
| `/users/:uconst/bookmarks/persons` | BookmarkedPersons | A list of the user's bookmarked persons |
| `/users/:uconst/ratings` | RatingsPage | A list of the user's rated titles |
| `/users/:uconst/search-history` |  |  |

## Titles routes
| Route | React component | What it is |
|---|---|---|
| `/titles` | Titles | A list of titles |
| `/titles/:tconst` | TitleOverview | A specific title and its information |
| `/titles/:tconst/actors` | Cast | A full cast list for a specific title |
| `/titles/:tconst/similar` | Similar | A list of titles similar to the specific title |
| `/titles/:tconst/seasons` | SeasonOverview | A list of seasons for a specific title |

## Persons routes
| Route | React component | What it is |
|---|---|---|
| `/persons` | Persons | A list of persons |
| `/persons/:nconst` | PersonOverview | A specific person and its information |
| `/persons/:nconst/titles` | Credits | A list of titles a specific person has been credited on |
| `/persons/:nconst/co-players` | CoPlayers | A list of actors who have co-acted with a specific person |
| `/persons/:nconst` |  |  |
