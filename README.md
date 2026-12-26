# LOVORA — starter project

A Next.js 14 + React Three Fiber starter for LOVORA, featuring the Our Love Museum experience.

## Included in this first build
- Responsive romantic-galaxy landing page
- Interactive 3D museum scene (orbit camera, portal, sample memory frames, two placeholder avatars)
- Five room concept section
- Creator-studio preview modal
- Mobile-friendly layout

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Important prototype notes
- The two figures in the 3D scene are placeholder geometric characters, not photo-generated avatars yet.
- The museum controls currently use orbit/drag camera interaction. Third-person walking controls are the next implementation milestone.
- Music is not bundled. Add an appropriately licensed instrumental audio file and wire it to the sound control before launch.
- Photo upload, AI avatar generation, database persistence, authentication, payment, and publishing are not implemented in this starter.
- The planned price is ₹50 per published museum; validate AI, storage, hosting, and payment costs before selling.

## Next milestones
1. Creator form and secure photo upload.
2. Character model generation and GLB loading.
3. Third-person movement, joystick, collision and touch controls.
4. Supabase schema/storage and private museum drafts.
5. Razorpay order creation, server-side verification and webhook publishing.


## Creator Studio (first build)

Open `/create` or click **Start creating** on the landing page. The first Creator Studio step supports names, a special date, up to 8 local photo previews, an opening note, a browser-local draft, and a preview modal. This is a front-end prototype: drafts are stored only in the current browser, photo files are not uploaded to a server, and there is no account, payment, permanent publishing, or share-link backend yet.
