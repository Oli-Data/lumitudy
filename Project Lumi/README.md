# Lumitudy Assistant: Where She Shows Up

The study assistant is still called "Lumi" internally. "Lumi" will not be her public name, because D2L has a registered "D2L LUMI" mark for a similar AI learning tool. Her public name is still to be decided. For the January pilot, the feature is labeled "Study Planner."

## Who she is

- She is the daisy from the Lumitudy logo, with a small face. The brand logo and app icon stay faceless. The face belongs only to the character.
- She should feel like a friend and study buddy, not a tool. Warm, direct, a little humor.
- Her core edge: she comes to the student. Most study AIs wait to be asked. She notices what the student is doing and offers help on her own.
- She makes the calls on topic, timing, and length. No settings panel. The user's only controls are yes, not now, or off.

## Inside the app

1. **Corner daisy.** Always visible in the bottom corner of every screen. Feels like a companion hanging out, not a help widget.
2. **Peek bubble.** Her first message pops out of the corner daisy as a small bubble (for example, "Want to try one question?") before any chat opens. Tapping it opens the full chat.
3. **Chat sheet.** Opens from the daisy as a bottom sheet. Her messages use a distinct comic-style bubble (slight tilt, offset shadow, small tag like "Quick Review") so her voice looks different from the rest of the glassy UI. Show her flower once, next to her bubble, not also in the header.
4. **Monday plan screen.** Her weekly plan, which the user accepts or edits. She still suggests things on the edit page.
5. **Quiet lines in the planner.** For paused features, a low-key line like "Commute recap available for Friday's quiz" with one tap to use it. No push notification.
6. **"What I can do" card.** One screen listing every feature and whether it is on, paused, or off. Turns "she doesn't do this" into "oh, I turned that off."

## Outside the app (native Swift features)

1. **Notifications** with action buttons (Start session, Snooze 30 min, Reschedule):
   - Morning message with the day's plan and time estimates
   - Ping shortly before each study session, offering to time and log it
   - Check-in about an hour after an assignment's estimated time
   - Reschedule prompt after a skipped session
   - Friend pings to set up study sessions without the user asking
2. **Live Activities.** Study-session timer on the lock screen and Dynamic Island.
3. **Widgets.** Today's plan and the next deadline on the home screen, so she is visible without sending notifications.
4. **CarPlay and background audio.** Commute recaps that play like a short podcast (for example, an 8-minute recap of a topic before a quiz).
5. **Siri and App Intents.** "Hey Siri, what's due this week?"
6. **Focus filters.** She goes quiet automatically during Sleep or Work focus.

## How she handles "no"

- **Silence** (ignoring a suggestion): snooze and try again later, a couple of times over a week or so, then occasionally re-ping.
- **"Not now"** (default no): pauses that feature for two weeks, then it returns on its own.
- **"Off"** (needs a second tap to confirm): stops that feature for good, except she can ask once before a high-stakes moment, like "You turned off commute recaps. Want one for Thursday's midterm?"
- Paused or off features stay visible as quiet lines in the planner and on the "What I can do" card.
- Log which features get paused or turned off and how often. If many testers turn off a feature, the feature needs work, not the users.

## Still to design

Her expressions in different states, so the face brings her to life. Ideas to explore:

- Happy or proud when a session or deadline is finished
- Gentle nudge when a session is skipped
- Sleepy or quiet during Focus mode or late at night
- Excited when friends join a study session
- Thinking while generating a plan or recap

Keep expressions small and readable at icon size.
