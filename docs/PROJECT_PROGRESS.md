# LeetCode Revision Tracker — Project Progress

**Last updated:** December 23, 2026  
**Target MVP completion:** January 17, 2027  
**Current phase:** Backend — User Problem Management

## 1. Project Overview

A personal LeetCode revision tracker that helps users save coding problems, maintain notes, schedule revisions and track their revision progress.

### Main features
- User registration and login
- Search and filter LeetCode problems
- Save problems to a personal library
- Add personal notes
- Schedule problem revisions
- View due and overdue problems
- Mark revisions as completed
- Dashboard showing revision progress

## 2. Technology Stack

| Layer | Technology |
|---|---|
| Frontend | React, Tailwind CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas |
| ODM | Mongoose |
| Authentication | JWT, HttpOnly Cookies |
| Password Security | bcryptjs |
| API Testing | Postman |
| Version Control | Git and GitHub |

## 3. Completed Work

### Backend Setup
- [x] Node.js and Express setup
- [x] MongoDB Atlas connection
- [x] Environment variables configured
- [x] Basic Express middleware configured
- [x] Backend folder structure created
- [x] Git ignore configured

### Database Models
- [x] User model
- [x] Problem model
- [x] UserProblem model
- [x] Compound unique index for user-problem pairs

### Problem Catalogue
- [x] LeetCode dataset downloaded
- [x] Dataset mapped to Problem schema
- [x] Bulk import script created
- [x] Problem records imported into MongoDB
- [x] GET /api/problems implemented
- [x] Search and difficulty filters implemented
- [x] Pagination implemented
- [x] Invalid difficulty validation implemented
- [x] Problem retrieval tested

### Authentication
- [x] Registration endpoint
- [x] Password hashing with bcrypt
- [x] Login endpoint
- [x] Password verification
- [x] JWT generation
- [x] HttpOnly cookie authentication
- [x] Authentication middleware created

## 4. Current Work

### User Problem Management

Route file: `Backend/src/routes/userProblem.route.js`

- [x] UserProblem model created
- [x] User-problems route file created
- [x] Route mounted in app.js

**POST — Save a problem**
- [x] POST endpoint implemented
- [x] Check whether the global problem exists
- [x] Prevent duplicate saved problems
- [x] Authentication middleware integrated
- [x] Validate missing and invalid problem IDs
- [x] Handle duplicate database entries
- [x] Test successful problem saving (201)
- [x] Test duplicate saving (409)
- [x] Test missing problem ID (400)
- [x] Test invalid ObjectId (400)
- [x] Test problem not found (404)
- [x] Test unauthenticated request (401)

**GET — Retrieve saved problems**
- [x] GET endpoint implemented
- [x] Retrieve only the authenticated user's records
- [x] Populate the associated Problem documents
- [x] Test successful retrieval (200)
- [x] Test empty saved-problems list (200)
- [x] Test unauthenticated request (401)
- [x] Verify users cannot see another user's saved problems

**PATCH — Update saved problems**
- [x] PATCH endpoint implemented
- [x] Update personal notes
- [x] Update revision frequency
- [x] Update next revision date
- [x] Support null to clear revision frequency
- [x] Support null to clear next revision date
- [x] Validate UserProblem ObjectId
- [x] Validate positive integer revision frequency
- [x] Validate next revision date
- [x] Prevent updates to another user's records
- [x] Handle empty update requests (400)
- [x] Enable Mongoose update validators
- [x] Test successful updates (200)
- [x] Test invalid frequency and date inputs (400)
- [x] Test omitted fields remain unchanged
- [x] Test invalid ID, unauthenticated request and ownership protection

**DELETE — Remove a saved problem**
- [ ] Implement DELETE endpoint
- [ ] Validate UserProblem ObjectId
- [ ] Ensure users can delete only their own saved records
- [ ] Return 404 when the record does not exist
- [ ] Test successful deletion
- [ ] Verify the global Problem document remains untouched
- [ ] Test unauthenticated deletion

**Completed milestone:** POST, GET and PATCH endpoints successfully implemented and tested.

**Immediate next task:** Implement the DELETE endpoint to remove a problem from the authenticated user's personal library without deleting the global Problem record.

## 5. Upcoming Backend Work

### Revision Management
- [ ] Calculate the next revision date
- [ ] Implement revision completion endpoint
- [ ] Update revision dates after completion
- [ ] Retrieve due-today problems
- [ ] Retrieve overdue problems
- [ ] Prepare dashboard statistics

### Authentication Improvements
- [ ] Automatic login after registration
- [ ] Logout endpoint
- [ ] Current-user endpoint
- [ ] Consistent email normalisation
- [ ] Review cookie security settings
- [ ] Integrated authentication testing

### Backend Completion
- [ ] Test all endpoints
- [ ] Handle invalid and missing inputs
- [ ] Handle database errors
- [ ] Document backend APIs
- [ ] Write backend setup documentation

## 6. Frontend Work

- [ ] Initialise React project
- [ ] Configure Tailwind CSS
- [ ] Set up routing and page layouts
- [ ] Build login and registration pages
- [ ] Build dashboard
- [ ] Build Problem Explorer
- [ ] Build My Revision Library
- [ ] Connect frontend with backend APIs
- [ ] Add loading and error states
- [ ] Add empty states and toast notifications
- [ ] Implement responsive layouts
- [ ] Add smooth transitions and micro-interactions
- [ ] Review accessibility and usability

## 7. Finalisation

- [ ] End-to-end testing
- [ ] Fix bugs and edge cases
- [ ] Review security and environment configuration
- [ ] Prepare README
- [ ] Add screenshots
- [ ] Complete project documentation
- [ ] Verify dataset licensing and redistribution permissions
- [ ] Publish project on GitHub
- [ ] Deploy application
- [ ] Verify production deployment

## 8. Documentation Plan

Documentation will be written alongside development rather than at the end.

Planned documents:

1. Project overview
2. Architecture
3. Database design
4. Backend setup
5. Authentication workflow
6. Problem management
7. Revision engine
8. Frontend architecture
9. API reference
10. UI/UX decisions
11. Deployment

Each feature document should explain:
- What the feature does
- Why we implemented it
- Concepts used
- Files involved
- How the request or UI flow works
- Important implementation decisions
- Problems encountered and solutions
- How the feature was tested

## 9. Current Development Rules

- Build one feature at a time.
- Understand the code before moving forward.
- Prefer small, incremental code changes.
- Test features after implementation.
- Update this progress file after every meaningful milestone.
- Document important concepts and decisions as we develop.
- Keep secrets and `.env` files out of GitHub.
- Keep the frontend clean, responsive and polished.

## 10. Next Action

**Resume from:** `Backend/src/routes/userProblem.route.js`

**Task:** Implement `DELETE /api/user-problems/:id` to remove a saved problem belonging to the authenticated user.

Important: Delete only the corresponding UserProblem document. Never delete the global Problem document.

After completing and testing DELETE, move to revision scheduling and revision management.