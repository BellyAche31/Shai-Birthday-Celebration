# Audio

`background-music.mp3` — the ambient loop, referenced by
`invitationConfig.musicFile`. **Not committed yet**; drop the real file in here
under exactly that name.

It plays only after the guest's first real interaction (breaking the wax seal),
because browsers block audio before any gesture. It loops, starts at
`invitationConfig.musicVolume` (0.3), and the floating player bottom-right
gives a second, explicit way to start or stop it.

If the file is missing, playback simply fails silently — the rest of the
invitation is unaffected.
