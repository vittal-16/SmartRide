# SmartRide MVP Prototype

This is an interactive React Native + Expo frontend prototype for the SmartRide concept.

## Included
- Custom SmartRide homepage
- Pickup and destination fields
- Quick destination shortcuts
- Private ride selection
- Optional double-sharing selection
- Simulated passenger matching
- Simulated match acceptance and fare display
- Prototype booking confirmation
- About SmartRide page
- Bottom navigation

## Run locally

1. Install Node.js LTS.
2. Extract this folder.
3. Open a terminal inside the `SmartRide_MVP` folder.
4. Run:

   npm install
   npx expo start

5. Install Expo Go on your Android phone and scan the QR code, or press `a` to open an Android emulator.

## Prototype limitations
This is a frontend demonstration. It does not yet connect to FastAPI, Supabase, PostgreSQL/PostGIS, Google Maps, drivers, live location, payments, or real matching. The match button simulates a successful match. Fares are illustrative only.

## Next integration phase
Connect the screens to FastAPI endpoints, implement real matching and pricing, then integrate maps and driver workflows.
