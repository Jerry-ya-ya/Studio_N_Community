# jackandbeanstalk #

<h1 style="color:gold;"> V1 </h1>

## 2025/06/09 ##

- Set up the website architecture.

## 2025/06/11 ##

- Set up routing to implement SPA navigation and add a crawler page.

- 💥 Didn't change branches before developing. Now there’s a huge conflict mess.

- Text and artwork for the homepage.

- Text and artwork for the loginpage and minor homepage adjustments.

- 💥 Due to unknown reasons, some files reverted to their original version. I need to restore the previous commit from GitHub.

- Text and artwork for the memberpage and added nav for memberpage.

- 💥 Can't select the input blocks and button of loginpage.

- Text and artwork for the register page. Complete the register component. Add some decorate.

## 2025/06/12 ##

- Rebase all the branch to branch Jerry.

- 🔧 Fix the bug ID:1 and the animations of title box in memberpage.

## 2025/06/13 ##

- Complete the Login page and create the forgotpasswordpage for it.
    (routerLink should add '/' for root-level redirection)

- Complete the login and logout feature, turn some navbar to private and connect SQL.

- Complete the todo feature, create an interceptor, and inject it.

- Complete the profile feature with editable email, nickname, and avatar.

## 2025/06/14 ##

- Complete the Usersquarepage.

- Complete the change password feature in setting page.

- Complete the crawler for Hacker News and schedule it to run every 15 minutes.

## 2025/06/16 ##

- Complete the email verification when registering an account.

<h1 style="color:gold;"> V2 </h1>

## 2025/06/16 ##

- Dockerlize the whole project and switch Microsoft SQL to PostgreSQL.

- 💥 Nginx often returns a 404 error, and users need to re-enter the URL to get redirected to the homepage.

- Create and adjust the Nginx configuration.

## 2025/06/21 ##

- Architecture design supporting multi-mode Docker configuration, successfully building a dual-container system for both development and deployment environments.

## 2025/06/22 ##

- Implement README and Todo documents.

- Implement a feature to resend the verification email using Gmail.

## 2025/06/23 ##

- Restructure the project by linking subpages to the main page, and organizing subpage components under the main page’s folder. Separate the crawler logs from Python application logs.

- 💥 The root cause appears to be blocking or concurrent execution of scheduled threads, leading to missed jobs.

- 🔧 Fix thread blocking issues and implemented proper exception handling to improve stability.

- 💥 The current crawler process freezes after approximately five runs. To resolve this, we plan to migrate the task scheduling to Celery for more reliable asynchronous execution.

## 2025/06/24 ##

- 💥 Platform incompatibility with native binaries was caused by lock files and node_modules created on Windows. To resolve this, remove the lock files and node_modules, allowing Docker to perform a clean installation during the build process.

- Implement Playwright support along with a dedicated container to perform end-to-end testing of Angular content and interactive UI components.

## 2025/06/28 ##

- 💥 Docker consumes too much memory, so the user configured .wslconfig settings.

- 💥 The memory limit set for Docker was too low and no swap was configured, causing the disk usage to spike to 100%.

## 2025/06/29 ##

- Organize the project, environments, and related .yml configurations to support three stages: development, testing, and deployment.

- Completed Playwright automation for verifying the registration feature and facilitating future tests of post-login functionalities. Additionally, exposed a test API on the backend for the test environment.

## 2025/06/30 ##

- 💥 Playwright is unable to properly load components and data that require login access

## 2025/07/02 ##

- 💥 Playwright is currently unable to connect to the Angular container, so automated tests are temporarily executed on the local machine instead.

- Refactored the structure to separate Playwright from the Angular frontend.

## 2025/07/03 ##

- Adjusted the photos on the team members page and cleaned up the images in the public directory.

- Implemented super admin and admin functionalities, updated the .env file, and revised Playwright test functions.

## 2025/07/04 ##

- Implemented role checks for admin and super admin, and added a dedicated navbar for them.

## 2025/07/06 ##

- Refactored the frontend structure and implemented an admin promotion feature for the super admin.

## 2025/07/07 ##

- Implemented a feature that allows the super admin to demote an admin.

- 💥 The .yml failed to load the .env from the env folder during container build, so the .env was moved to the project root.

- 💥 Changed the exposed port of the Docker container’s database to avoid conflicts with the local database.

## 2025/07/08 ##

- Implemented a Redis container, updated the YAML file, and moved the .env file back to the project root directory.

- Implemented a Celery container.

- 💥 Changing user roles caused the query results to become unordered, so a sorting rule was implemented on the backend to maintain consistent order.

## 2025/07/13 ##

- Connected Celery with Redis to enable Celery Beat to schedule and execute tasks.

## 2025/07/14 ##

- Improved the visual design of the navbar, implemented responsive layout for various screen sizes, enhanced color contrast, and updated the logout button with a red color for better visibility.

- Improved the design of the registration page.

## 2025/07/15 ##

- Redesigned the navbar into a hamburger menu for better responsiveness, adjusted the layout of the Single Page Application and navbar, and applied CSS refinements to various pages.

## 2025/07/16 ##

- Improved the visual design of the user square, refined the member page’s CSS, resolved image rendering issues on the promote page, and made layout adjustments to the navbar for better consistency.

## 2025/07/17 ##

- Improved the design of the user profile and fixed CSS issues on several pages.

- Improved the design of the user's Todo List page.

<h1 style="color:gold;"> V3 </h1>

- Implemented a feature that allows users to add friends.

## 2025/07/18 ##

- Implemented a feature that allows users to delete friends.

- 💥 Fixed an issue where the public navbar would disappear when the user did not have super admin privileges.

- Implemented the functionality to send, accept, and remove friend requests.

## 2025/07/21 ##

- Implemented the functionality to enter a user's public page by clicking on their name, and improved the design of the friends page.

## 2025/08/15 ##

- Trying to pulled images from Docker Hub to Microsoft Azure containers.

## 2025/08/16 ##

- Go through setbacks and hardships.

## 2025/08/17 ##

- Go through setbacks and hardships.

## 2025/08/18 ##

- 💥 Removed dependency on prod.yml, added a health check for Angular, and modified the Nginx configuration.

- Successfully pulled the Angular image from Docker Hub to a Microsoft Azure container and deployed it with HTTPS enabled.

## 2025/08/19 ##

- 💥 Added a health check route for Flask and modified the database connection logic to prevent the app from shutting down on failure.

- Successfully pulled Flask from Docker Hub into a Microsoft Azure container and connected it to a PostgreSQL database.

## 2025/08/20 ##

- 💥 Fixed all hardcoded API URLs in the frontend and corrected the allowed HTTP methods.

- Made most features functional after deployment to Azure, except for the scheduled crawler.

## 2025/08/21 ##

- 💥 Each query requires reconnecting to the database, resulting in the need to re-establish the connection before every session, which negatively impacts user experience.

- Connection Pooling the PostgreSQL database and updated the .env.example file.

- Created and improved the design of the website introduction page.

- Improved the design of the Member page.

## 2025/08/22 ##
- Improved the design of the Resendverification page.

- Created and improved the design of the post-wall page.

## 2025/08/23 ##

- 💥 The API for fetching GitHub repository data is causing users to be forcibly logged out. To avoid triggering the logout logic, a new HTTP client without interceptors was created.

- Created and improved the design of the userhome page. Added the user creation time to the user cards on the Square page.

## 2025/08/25 ##

- 💥 Installing the package causes the navbar and multiple other packages to malfunction.

- Repackaged the Angular project and upgraded the version from 19.2.14 to 20.2.0 to resolve the package installation issue.

## 2025/08/26 ##

- 💥 In Angular 20, the new version outputs the build files into the browser subdirectory instead of directly under dist/frontend. Updated the Dockerfile to correctly copy the files.

- Created and improved the design of the tutorial page. Update content on the About page.

## 2025/08/27 ##

- Update content on the Home page and Tutorial page.

- Implemented the functionality to edit and delete posts.

- Update content on the Home page.

## 2026/03/03 ##

- Refactored the backend structure to centralize route management, and fixed an issue where the super admin could not be correctly identified during registration.

## 2026/03/03 ##

- Implemented backend test scripts with pytest to the testing environment, and separated the development, testing, and production environment groups.

## 2026/03/16 ##

- Implemented startup, shutdown, pause, and rebuild scripts for the three application environments.

## 2026/03/17 ##

- Implemented pytest tests for the user registration feature.

- Centralized backend environment management by consolidating environment variable files into a single file.

- Update content on the README.md page.

## 2026/03/18 ##

- Update angular kits and angular kits update steps part in README.md.

## 2026/03/20 ##

- Implemented pytest tests for the superadmin registration feature and the registration email sending feature.

<h1 style="color:gold;"> V4 </h1>

## 2026/07/03 ##

- Fix backend admin checks and update frontend images.

- Harden backend auth identity and request validation.

- Fix profile email validation, post pagination, and production config.

- Redesign the CMENStudio homepage.

## 2026/07/04

- Add timed EDEN and CMENStudio theme switching.

- Add themed community news and polish the navigation menu.

- Refine homepage news cards with glass overlays.

- Unify the Angular pages with the shared studio theme.

- Unify Angular themes and redesign the member directory.

- Modernize the WPA tutorial page.

- Modernize the registration page.

- Modernize the login page.

## 2026/07/05

- Modernize private settings and fix friend page background.

- Modernize the private profile page.

- Modernize the private crawler page.

## 2026/07/08

- Fix missing todo route in Docker deployment.

## 2026/07/09

- Improve theme contrast and add the ouroboros day-night control.

- Add friend actions to the square page.

- Improve square page readability and remove fake like counts.

## 2026/07/10

- Add project recruitment pages and APIs.

## 2026/07/11

- Add recruitment management tools.

## 2026/07/12

- Add project todo dispatch for recruitment teams.

- Group project todos and refresh the todo page.

- Improve login redirect and friend request refresh.

- Add fallback avatars to the square page.

## 2026/07/14

- Add todo priority and Alembic migrations.

- Add fallback avatars to private post pages.

- Improve logout navigation and login autofill.

- Upgrade Angular frontend from 20 to 21.

## 2026/07/15

- Upgrade Angular frontend from 21 to 22.

- Add admin homepage news content management.

- Improve admin content responsive layout.

## 2026/07/16

- Normalize backend timestamps to UTC+8.

- Add public update worklog page.

## 2026/07/17

- Reverse update timeline and stabilize todo project groups.

## 2026/07/18

- Add todo claim ownership workflow.

- Reduce post page CSS budget usage.

- Add homepage i18n with a global language dropdown.

- Add i18n translations to the hamburger menu.

- Add Japanese and Korean i18n support.

- Add i18n to global controls and update the frontend build image.

## 2026/07/19

- Add i18n support to the members page.

- Add i18n support to the about page.

- Add i18n support to the tutorial page.

- Add i18n support to the update page.

- Add i18n support to the register page.

- Add i18n support to the login page.

- Add i18n support to the private home page.

## 2026/07/20

- Add i18n support to the private post wall.

- Add i18n support to the private square page.

- Add i18n support to the private recruitment page.

- Add i18n support to the private friend page.

- Add i18n support to the private todo page.

- Add i18n support to the private setting page.

- Add i18n support to the private profile page.

- Add i18n support to the private crawler page.

- Add i18n support to the admin content page.

## 2026/07/21

- Add Angular Material snackbar notifications to the login page.

- Replace session expiration alerts with snackbar notifications.

- Unify frontend styling with the Eden Night theme.

- Add logout success snackbar notifications.

## 2026/07/22

- Add a site theme controller to settings.

- Fix external API 401 logout by scoping auth interception.

## 2026/07/23

- Add admin-managed public member content with GitHub URLs.

- Add member avatars and fixed member roles.

- Sync admin member editor scrolling.

## 2026/07/24

- Show registered users as public members with profile GitHub URLs.

- Combine project todo publishing and management cards.

## 2026/07/29

- Optimize content scrolling and todo summary layout.

- Restyle post wall without emoji decorations.

- Add home news background image management.

- Lock world cycling by default and align login register link.

- Replace world toggle with logo mode switch and cycle control.

- Redesign sidebar navigation as an icon rail.

- Separate app shell layout from sidebar rail.

- Float top controls and align public home hero.

- Use rotating cycle icon for world automation.

## 2026/07/30

- Fix sidebar rail icon sizing with collapsed scrollbars.

- Add sidebar brand wordmark home entry.

- Align top controls with sidebar toggle.

- Add daily check-in rewards with immediate UI updates.

- Add seven-day check-in progress card.

## 2026/08/01

- Add superadmin point totals and split user list layout.

- Apply brand fonts to the public home hero.

- Add admin project recruitment overview page.

## 2026/08/02

- Add admin project todo details to recruitment overview.

- Add profile avatar source preference.

## 2026/08/03

- Fix friend avatars and member profile linking.

- Add todo claim completion gates and effort levels.

- Align todo level controls and defaults.

## 2026/08/04

- Add project completion review workflow.

## 2026/08/05

- Update todo priority multiplier controls.

- Move settlement requests to todo projects.

- Update todo review groups and persist sidebar state.

- Refine todo completion review flow.

## 2026/08/06

- Add recurring todo settlement cycles.

## 2026/08/07

- Unify page surfaces and improve scroll performance.

## 2026/08/08

- Add black and white site themes.

- Improve private profile and crawler responsive layouts.

## 2026/08/09

- Add more site themes and refine setting layout.

- Add admin activity management page.

- Connect admin activity management to backend.

- Fix activity refresh and responsive recruit layout.

## 2026/08/10

- Refactor setting and activity hero cards.
## 2026/08/11

- Improve browser credential support for login.

## 2026/08/13

- Add remember me refresh tokens and register credentials support.

- Add private home post hearts.

## 2026/08/14

- Sync browser tab branding with world mode.

- Support opening sidebar brand link in new tabs.

- Add superadmin website logs scaffold.

- Add account soft delete controls and promote avatar fallback.

## 2026/08/15

- Add backend register log writer.

- Connect register JSON logs to superadmin logs.

## 2026/08/16

- Persist collapsible superadmin log cards.

- Add project recruitment logs to superadmin monitoring.

- Add sign in logs to superadmin monitoring.

## 2026/08/17

- Add admin content logs to superadmin monitoring.

- Add news logs to superadmin monitoring.

- Add public and private activity pages.

- Add admin activity visibility filter.

## 2026/08/18

- Fix activity page loading and private visibility.

- Add activity scheduling and date picker.

## 2026/08/19

- Refine activity pages and admin targeting.

## 2026/08/20

- Move private logs into admin logs.

## 2026/08/21

- Refactor superadmin promote user grid.

- Add project tokens and user experience fields.

- Improve admin activity user preview.

## 2026/08/22

- Fix private todo team publishing and priority display.

- Refactor private todo task card layout.

- Refactor public tutorial comparison and step carousel.

## 2026/08/23

- Add todo token costs and persisted folds.

## 2026/08/24

- Add todo settlement coin rewards.

## 2026/08/25

- Add todo settlement audit logs.

- Collapse raw audit log details by default.

## 2026/08/26

- Add i18n support to public activity page.

- Add i18n support to private activity page.

- Add i18n support to admin logs page.

- Add i18n support to admin activity page.

- Add i18n support to superadmin promote page.

- Add i18n support to superadmin logs page.

## 2026/08/27

- Add private schedule page.

- Refine private schedule class controls.

- Clear private schedule by default.

## 2026/08/28

- Add user schedule persistence.

- Refine schedule loading and class controls.

- Wire about page cards to theme colors.

- Restrict destructive database test endpoints to explicit testing mode and preserve E2E test access through the test Compose environment.

- Harden production startup with an explicit production environment, consistent configuration resolution, and regression coverage against test endpoint exposure.

- Add Redis-backed IP and account rate limits for login, registration, and verification email resend requests, with hashed identifiers and backend regression coverage.

- Restrict production host exposure to the frontend entry point, proxy API and uploads through Nginx, preserve trusted client IPs, and reduce the frontend Docker build context.

## 2026/08/29

- Enforce server-side password strength rules for registration and password changes, update password field constraints and examples, and add regression coverage.

- Validate uploaded images by decoded content, enforce image and animation resource limits, re-encode files with generated names, strip metadata, and add malicious upload regression coverage.

- Move JWT refresh tokens from localStorage to scoped HttpOnly cookies, add CSRF-protected refresh requests and cookie-clearing logout flows, and add regression coverage for secure production cookie behavior.

- Restrict crawler job triggers to administrators, replace the side-effecting test GET route with POST, hide manual triggers from regular users, and add authorization regression coverage.

## 2026/08/30

- Add private achievement page with navigation and i18n support.

## 2026/09/01

- Display earned check-in coins on the private achievement page with localized labels and regression coverage.

## 2026/09/05

- Expand achievements to 15 data-driven milestones for check-ins, projects, token usage, tasks, posts, friends, and coins.

## 2026/09/08

- Add pytest coverage for Todo authentication, CRUD validation, ownership, team claims, assignments, and project token budgets.

- Add centralized server-side achievement verification with persistent unlock records and API-triggered progress checks.

- Add activity audit logging for admin mutations and expose the records in the admin logs page.

## 2026/09/09

- Add admin role audit logging for superadmin promotions and demotions with regression coverage.

- Add account audit logging for profile changes, avatar uploads, and soft deletion with admin visibility and regression coverage.

- Move sign-in audit logs from the admin console to a superadmin-only route and view with authorization coverage.

- Log project recruitment joins, departures, deletions, review submissions, and rejections to project_member.log with admin display coverage.

- Add security audit logging for password changes, email verification and resend events, and refresh-token logout clearing with superadmin visibility and regression coverage.

## 2026/09/10

- Keep account audit logs in the admin view while moving sign-in audit logs to the superadmin-only view.

- Add Todo action audit logging for lifecycle events and project token deductions with superadmin visibility and regression coverage.

- Expose superadmin promotion and demotion audit logs in the frontend logs dashboard with localized labels and regression coverage.

- Add token-driven project levels with persisted migration, automatic consumption upgrades, Roman-numeral UI labels, and regression coverage.

- Move registration audit logs from the admin console to a superadmin-only route and dashboard with authorization coverage.

- Add pytest coverage for project recruitment creation, membership, review authorization, difficulty scoring, and Todo reward settlement.

- Add comprehensive pytest coverage for backend audit log parsing, file fallback behavior, limits, responses, and role authorization.

- Add pytest coverage for activity payload validation, audience filtering, CRUD authorization, feed ordering, and image management.

- Add pytest coverage for admin home news validation, CRUD, image uploads, member listings, and superadmin role management.

- Add pytest coverage for post CRUD validation, authorization, likes, serialization, and pagination.

- Add pytest coverage for friend request validation, listing, acceptance, rejection, deletion, authorization, and profile serialization.

- Add pytest coverage for check-in status, history validation, daily rewards, duplicate prevention, and authentication.

- Add pytest coverage for profile retrieval, updates, email reverification, public serialization, and protected account deletion.

## 2026/09/12

- Upgrade vulnerable Flask, Werkzeug, Requests, urllib3, and python-dotenv dependencies across backend services.

- Add per-Todo reviewer experience rewards with user persistence, migration, API serialization, and regression coverage.

- Add per-Todo PM experience rewards for project owners with user persistence, migration, API serialization, and regression coverage.

- Add persisted refresh-token rotation, family-wide replay revocation, logout and account-security revocation, migration, and regression coverage.

- Restrict member email and audit-log IP/email exposure to superadmins.

- Keep access tokens in memory, centralize safe refresh retries, and enforce a restrictive Nginx Content Security Policy.

- Redirect email verification to an idempotent frontend completion flow without issuing access tokens.

- Enforce post and recruitment text limits, share a per-member rate limit across post, friend-request, project, join, and Todo creation endpoints, align frontend constraints, and add regression coverage.

## 2026/09/13

- Resolve Alembic migration heads with a no-op merge revision.

- Display PM and review levels alongside coin balances across private square, friend, profile, and public member pages with API serialization and regression coverage.

- Add user-editable allowlisted capability cards to private and public member profiles.

- Centralize account roles in a permission-backed registry with generic superadmin role management APIs, protected assignments, audit logging, and regression coverage.

- Apply Todo-style project level badges to private recruitment and admin project views.

- Add an admin form builder with constrained JSONB schemas, version-safe CRUD APIs, role guards, localization, and regression coverage.

- Add a localized user survey center with versioned submissions, validated answers, response snapshots, navigation, and regression coverage.

## 2026/09/14

- Refactor private survey cards with the shared studio theme and a responsive side-by-side selection and response layout.

- Add user-scoped survey draft autosaving, restoration, and localized snackbar feedback.

- Add scheduled and manual form settlement with admin controls, submission cutoff enforcement, user status displays, migration, and regression coverage.

- Linearize the Alembic revision chain and make form migrations tolerate schemas precreated by the development app.

## 2026/09/15

- Add a superadmin form statistics dashboard with version-aware aggregates, configurable auto-refresh, settlement-time final refreshes, localization, and authorization coverage.

- Require validated GitHub repository links for recruitment creation and replace free-form contact entry with localized contact method options.

- Turn recruitment list items into accessible project detail dialogs with complete creation data, member capacity, avatar-based contributor rosters, highlighted leaders, and join controls.

- Make published recruitment member lists independently expandable and collapsible with accessible localized controls and regression coverage.

- Deactivate accounts after seven check-in-free days, automatically remove project memberships, release all claimed tasks, and reactivate returning users on check-in.

## 2026/09/16

- Add a superadmin product management page with pricing, limited inventory, restocking, publishing, preset images, secure uploads, persistence, and API coverage.

- Add per-project Todo settings that prevent leaders from assigning, claiming, or completing their own tasks, with server-side enforcement, localization, migration, and regression coverage.

- Add a superadmin special abilities page for audited 10–30 minute API rate-limit overrides with automatic expiry, locked scope, localization, migration, and regression coverage.

- Advance the API rate-limit override migration to revision 031 after the current main migration head.

- Add member-submitted project task requests with leader acceptance or rejection, priority and token handling, automatic assignment into the completion workflow, localization, migration, and regression coverage.

- Renumber the project Todo settings and request migrations after the current main migration head to resolve Alembic revision conflicts.

- Complete the task branch's Alembic chain with the main user activity and rate-limit migrations to resolve missing revision dependencies.

- Add persisted PM and review levels with 100-point experience progression, corrected level displays, profile progress bars, migrations, and regression coverage.

- Advance the PM and review level migration to revision 034 after the current main Alembic head to eliminate migration conflicts.

- Add a private user marketplace with published product purchasing, atomic inventory tracking, minute auto-refresh, and configurable persisted manual refresh limits.

- Advance the store product and purchase migrations to revisions 035 and 036 after the current main Alembic head to eliminate migration conflicts.

- Sync the store branch with the current main user activity and migration chain to resolve database migration conflicts.

- Restore missing frontend and backend implementations for rate-limit overrides, project Todo workflows, user levels, and store features, and reconcile store migrations with existing tables.

## 2026/09/17

- Expose complete user monitoring fields in the superadmin promotion dashboard with account status, capabilities, progression, and deletion metadata.

- Add private Azure Container Apps topology and HTTPS forwarding smoke tests for authentication flows.

## 2026/10/16

- Add a public Cytoscape mathematical knowledge graph with configurable directed traversal, KaTeX details, lazy-loaded visualizations, static data, navigation, localization, and tests.

- Improve KaTeX formula spacing for limits, fractions, and responsive symbol definitions.

- Establish field and order axioms and their properties as the explorable foundations of the real-function knowledge graph.

## 2026/10/23

- Preserve KaTeX layout metrics in mathematical formulas and add rendering regression coverage.

- Add an environment-controlled Redis switch with in-memory Flask and Celery fallbacks, guarded task dispatch, and regression coverage.

## 2026/10/24

- Upgrade frontend and backend dependencies and harden Docker builds against the eMudhra certificate authority incident.

## 2026/10/27

- Prevent Redis credentials from appearing in backend startup logs and add regression coverage.

## 2026/11/11

- Add a skippable daily homepage animation that zooms into nested mathematics sets as student points move across ℝ², with localStorage playback tracking and reduced-motion support.

- Play the daily intro on all routes with student points converging from all directions, remove the CMENStudio switch and cycle controls, and hide the EDEN wordmark when the sidebar is collapsed.

- Require a dedicated token for test API mutations, bind test Compose web ports to loopback, and route Playwright through the Compose frontend with an isolated SQLite database by default.

## 2026/11/12

- Remove PostgreSQL and Redis host port mappings from development and test Compose, connect test services over the Compose network, and document host administration with Docker Compose exec.

## 2026/11/15

- Redesign the daily intro with a 3D meteor descent into Fu Jen Catholic University, nested mathematics sets, and overlapping closed balls that form EDEN, and configure production Compose for HTTPS on port 443 with Nginx TLS and mounted certificates.

- Format the mathematical knowledge graph as a bottom-up hierarchy rooted in field and order axioms, with orthogonal connectors, viewport fitting, and layout regression coverage.

## 2026/11/23

- Add a GitHub Pages static showcase with local JSON content, hash routing, subpath-compatible assets, showcase navigation, and a manual deployment workflow.
