# MoonWave — Beyond Sound

A full-stack music platform integrating modern web
technologies, digital audio processing and immersive
user experiences.

Developed by Tushar Gupta.

## 1. Project Overview

MoonWave is an independent software engineering project
that combines frontend engineering, backend architecture,
database management, application security and audio technology
within a unified music platform.

The application features BECALIVE, an original musical
composition presented through eight distinct sonic experiences.

## 2. Core Features

- Custom music playback engine
- Eight distinct audio experiences
- Synchronized lyrics and interactive seeking
- Digital audio processing
- User registration and authentication
- Database-backed session management
- Personalized music libraries
- Playlist creation and management
- Listening history
- Music catalogue management
- Search functionality
- Client-side navigation
- Media Session integration

## 3. Technology Stack

| Technology | Version / Implementation |
|---|---|
| Next.js | 16.5.1 |
| React | 19.2.4 |
| TypeScript | 5.x |
| Tailwind CSS | 4.x |
| Node.js | Server runtime |
| MongoDB Driver | 7.9.1 |
| Framer Motion | 12.43.0 |
| bcryptjs | 3.0.3 |
| JOSE | 6.2.18 |
| Lucide React | 1.27.0 |
| ESLint | 9.x |
| Audio Processing | Web Audio API |
| Version Control | Git and GitHub |
| Deployment | Vercel |

Versions reflect package.json declarations.

## 4. System Architecture

```mermaid
flowchart TD
    U[User] --> UI[Next.js and React Interface]
    UI --> C[Application Context Providers]
    C --> H[Custom Hooks]
    H --> A[Audio Playback Engine]
    A --> W[Web Audio API]
    C --> API[Next.js API Route Handlers]
    API --> S[Authentication and Security]
    API --> D[Database Access Layer]
    S --> D
    D --> M[(MongoDB)]
```

The application separates presentation, shared state,
audio processing, server-side logic and database access.

## 5. Frontend Architecture

The frontend uses the Next.js App Router, reusable React
components, TypeScript and shared context providers.

### Context Providers

| Provider | Responsibility |
|---|---|
| AudioProvider | Shared audio playback state |
| AuthContext | Authentication state |
| CatalogueProvider | Music catalogue state |
| LibraryProvider | User library state |
| NavigationContext | Application navigation |
| PlaylistProvider | Playlist state |
| ThemeProvider | Application theme |

### Custom Hooks

| Hook | Responsibility |
|---|---|
| useAudioPlayer | Audio playback management |
| useSearch | Search functionality |
| useSongLyrics | Lyrics management |

### Application Routes

| Route | Purpose |
|---|---|
| / | Home |
| /explore | Music discovery |
| /album | Album presentation |
| /artist | Artist presentation |
| /library | Personal music library |
| /playlists | Playlist management |
| /playlists/[id] | Individual playlist |
| /now-playing | Playback and lyrics |
| /becalive | Original music presentation |
| /experiences | Audio experience catalogue |
| /experience/[mode] | Individual audio experience |
| /sonic-journey | Musical journey |
| /sonic-chapters | Musical chapters |
| /our-message | Project philosophy |
| /about | Platform information |

## 6. Backend Architecture

The backend uses Next.js Route Handlers to expose
application functionality through HTTP APIs.

Server-side responsibilities include:

- Authentication and session management
- Request validation
- Music catalogue retrieval
- Library and playlist operations
- Listening history
- Lyrics retrieval
- Database connectivity
- Rate limiting
- Same-origin request checks

### Backend Modules

```text
lib/
├── api/
│   ├── noStoreJson.ts
│   ├── readJsonBody.ts
│   └── requireSameOrigin.ts
├── auth/
│   ├── cookie.ts
│   ├── password.ts
│   ├── rateLimit.ts
│   ├── requireActiveUser.ts
│   └── session.ts
├── db/
│   ├── collections.ts
│   ├── indexes.ts
│   └── types.ts
├── lyrics/
│   ├── sections.ts
│   └── sync.ts
└── mongodb.ts
```

## 7. Database Architecture

MongoDB provides persistent storage for application data.

The database architecture uses dedicated collections,
TypeScript data definitions and database indexes.

Core data domains include:

- Users
- Sessions
- Songs
- Albums
- Artists
- Playlists
- User libraries
- Listening history
- Audio experiences
- Rate limits
- Lyrics

Database setup and catalogue management are supported
through dedicated development scripts.

## 8. Authentication and Security

The application includes security mechanisms for
authentication, session management and API protection.

- Password hashing using bcryptjs
- JWT-based authentication using JOSE
- Cookie-based session handling
- Database-backed session management
- Active-user validation
- API rate limiting
- Same-origin request validation
- JSON request-body validation
- Cache-control utilities
- Environment-based secret management

Sensitive environment files and local development
backups are excluded from version control.

These mechanisms describe the implemented architecture
and do not constitute an independent security audit.

## 9. Audio Engine

The audio system uses browser audio technologies
and dedicated playback modules.

```text
app/player/
├── becaliveAudioExperiences.ts
├── mediaSession.ts
├── sonicEngine.ts
└── utils/
```

Core responsibilities include:

- Playback control
- Audio experience selection
- Digital signal processing
- Playback state synchronization
- Media Session integration
- Audio lifecycle management

### Synchronized Lyrics

The lyrics system associates lyric lines with
playback timestamps.

The interface supports:

- Active lyric highlighting
- Automatic scrolling
- Playback synchronization
- Interactive seeking

Dedicated scripts support lyrics importing,
migration, timing inspection, validation and publication.

## 10. API Reference

| Endpoint | Responsibility |
|---|---|
| /api/health | Application health |
| /api/auth/register | User registration |
| /api/auth/login | User authentication |
| /api/auth/logout | Session termination |
| /api/auth/me | Current user |
| /api/songs | Song catalogue |
| /api/albums | Album catalogue |
| /api/artists | Artist catalogue |
| /api/library | User library |
| /api/history | Listening history |
| /api/lyrics | Synchronized lyrics |
| /api/playlists | Playlist catalogue |
| /api/playlists/user | User playlists |
| /api/playlists/user/[id] | Individual user playlist |

## 11. Project Structure

```text
MoonWave/
├── app/
│   ├── api/
│   ├── components/
│   ├── context/
│   ├── hooks/
│   ├── player/
│   └── Application routes
├── lib/
│   ├── api/
│   ├── auth/
│   ├── db/
│   └── lyrics/
├── public/
├── scripts/
├── package.json
├── .gitignore
└── README.md
```

## 12. Local Development

### Prerequisites

- Node.js
- npm
- MongoDB
- Git

### Installation

```bash
git clone https://github.com/tushar3221/MoonWave.git
cd MoonWave
npm ci
```

### Environment Configuration

Create a local .env.local file with appropriate
development values.

```env
MONGODB_URI=
AUTH_SECRET=
APP_ORIGIN=http://localhost:3000
```

Use a dedicated development database and a securely
generated authentication secret.

Never commit environment credentials.

### Database Setup

```bash
npm run db:setup
npm run catalogue:seed
npm run catalogue:audit
```

### Development Server

```bash
npm run dev
```

Open http://localhost:3000.

### Quality Checks

```bash
npm run lint
npm run build
```

### Production Server

```bash
npm run start
```

## 13. Deployment

The application uses Vercel for cloud deployment
and MongoDB for persistent application data.

Production configuration requires appropriate
environment variables and access to authorized
audio assets.

Original audio files are intentionally excluded
from the Git repository. Complete audio playback
requires separately supplied authorized media.

## 14. Engineering Practices

- Component-based frontend architecture
- Separation of application responsibilities
- Type-safe development
- Centralized application state
- Reusable server-side utilities
- Database indexing
- Environment-based configuration
- Version-controlled development
- Production build verification
- Local backup management

## 15. Intellectual Property

BECALIVE is an original musical creation.

Original recordings and compositions are not
licensed for redistribution through this repository.

Third-party libraries and assets remain subject
to their respective licenses and terms.

Public repository access does not constitute
permission to redistribute original music or artwork.

## Author

**Tushar Gupta**

Full Stack Developer

GitHub: https://github.com/tushar3221

---

MoonWave — Beyond Sound
