# Route design (Subproject 3)

## NavBar routes
| Route | React component | What it is |
|---|---|---|
| `/` | Home | Frontpage and home screen of the application |

## Login routes
| Route | React component | What it is |
|---|---|---|
| `/login` | Login | Page where a registered user can log in |
| `/register` | Registration | Page where a visitor can register a user |

## User routes
| Route | React component | What it is |
|---|---|---|
| `/users/:uconst` | UserPage | Page where a logged in user can see their information, bookmarks, ratings, and search history |
| `/users/:uconst/edit-user` | EditUser | Where a user can change their first- and lastname along with their email |
| `/users/:uconst/change-password` | ChangePassword | Where a user can change their password |

## Titles routes
| Route | React component | What it is |
|---|---|---|
| `/titles` | BrowseTitles | A list of titles |
| `/titles/:tconst` | OverviewTitle | A specific title and its information |
| `/titles/:tconst/:query` | EpisodeOverview | Page for seeing an overview of episodes related to a specific title (series only) |

## Persons routes
| Route | React component | What it is |
|---|---|---|
| `/persons` | BrowsePersons | A list of persons |
| `/persons/:nconst` | OverviewPerson | A specific person and its information |

## Additional routes
| Route | React component | What it is |
|---|---|---|
| `/search` | Search | Search-page where a visitor or user can choose between different types of search, e.g. searching for an actor |