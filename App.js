import React, { useMemo, useState } from "react";
import {
  SafeAreaView, View, Text, TextInput, TouchableOpacity, ScrollView,
  StatusBar, StyleSheet, Alert
} from "react-native";

const COLORS = {
  navy: "#101C2C", navy2: "#17283D", green: "#16A878",
  pale: "#EAF7F2", ink: "#17212F", muted: "#718096",
  line: "#E6EBF0", white: "#FFFFFF", orange: "#F4A340"
};

const money = (n) => `₹${Math.round(n)}`;

function PrimaryButton({ title, onPress, disabled = false }) {
  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={onPress}
      disabled={disabled}
      style={[styles.primaryButton, disabled && { opacity: 0.45 }]}
    >
      <Text style={styles.primaryButtonText}>{title}</Text>
    </TouchableOpacity>
  );
}

function Tab({ label, active, onPress }) {
  return (
    <TouchableOpacity onPress={onPress} style={[styles.tab, active && styles.activeTab]}>
      <Text style={[styles.tabText, active && styles.activeTabText]}>{label}</Text>
    </TouchableOpacity>
  );
}

export default function App() {
  const [page, setPage] = useState("home");
  const [pickup, setPickup] = useState("Kempegowda International Airport");
  const [destination, setDestination] = useState("");
  const [rideType, setRideType] = useState("shared");
  const [passengers, setPassengers] = useState("1");
  const [poolJoined, setPoolJoined] = useState(false);
  const [matched, setMatched] = useState(false);
  const [bookingConfirmed, setBookingConfirmed] = useState(false);
  const [commuteJoined, setCommuteJoined] = useState(false);
  const [monitoringActive, setMonitoringActive] = useState(true);
  const [routeDeviation, setRouteDeviation] = useState(false);
  const [demoFareInput, setDemoFareInput] = useState("400");
  const [sharedDistanceInput, setSharedDistanceInput] = useState("12");
  const [soloDistanceInput, setSoloDistanceInput] = useState("8");

  const privateFare = 420;
  const demoTotalFare = Math.max(0, Number(demoFareInput) || 0);
  const sharedDistance = Math.max(0, Number(sharedDistanceInput) || 0);
  const soloDistance = Math.max(0, Number(soloDistanceInput) || 0);
  const totalDemoDistance = sharedDistance + soloDistance;
  const sharedSegmentFare = totalDemoDistance > 0 ? demoTotalFare * sharedDistance / totalDemoDistance : 0;
  const soloSegmentFare = totalDemoDistance > 0 ? demoTotalFare * soloDistance / totalDemoDistance : 0;
  const malleshwaramFare = sharedSegmentFare / 2;
  const majesticFare = malleshwaramFare + soloSegmentFare;
  const sharedFare = Math.round(majesticFare);
  const estimate = rideType === "shared" ? sharedFare : privateFare;

  const canContinue = pickup.trim().length > 0 && destination.trim().length > 0;

  function startSearch() {
    if (!canContinue) {
      Alert.alert("Add your locations", "Enter both pickup and destination to continue.");
      return;
    }
    setPoolJoined(false);
    setMatched(false);
    setBookingConfirmed(false);
    setRouteDeviation(false);
    setPage("options");
  }

  function joinPool() {
    setPoolJoined(true);
    setPage("matching");
  }

  function simulateMatch() {
    setMatched(true);
  }

  function confirmBooking() {
    setBookingConfirmed(true);
    setPage("confirmed");
  }

  function resetBooking() {
    setPage("home");
    setPoolJoined(false);
    setMatched(false);
    setBookingConfirmed(false);
    setDestination("");
  }

  const header = (
    <View style={styles.topBar}>
      <View style={styles.brandRow}>
        <View style={styles.logoMark}><Text style={styles.logoMarkText}>S</Text></View>
        <Text style={styles.brand}>smart<Text style={{ color: COLORS.green }}>ride</Text></Text>
      </View>
      <TouchableOpacity style={styles.avatar} onPress={() => Alert.alert("Account", "Account and profile features will be connected in the next development phase.")}>
        <Text style={styles.avatarText}>U</Text>
      </TouchableOpacity>
    </View>
  );

  function renderHome() {
    return (
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.hero}>
          <View style={styles.heroPill}><Text style={styles.heroPillText}>MOVE SMARTER • SHARE BETTER</Text></View>
          <Text style={styles.heroTitle}>Your city.{'\n'}Your ride.{'\n'}Your choice.</Text>
          <Text style={styles.heroSub}>Book a private ride or share your route with someone heading the same way.</Text>
          <View style={styles.heroStats}>
            <View><Text style={styles.statValue}>2 ways</Text><Text style={styles.statLabel}>to travel</Text></View>
            <View style={styles.statDivider}/>
            <View><Text style={styles.statValue}>1 app</Text><Text style={styles.statLabel}>for your journey</Text></View>
          </View>
        </View>

        <View style={styles.bookingCard}>
          <View style={styles.cardHeadingRow}>
            <Text style={styles.sectionTitle}>Where are you going?</Text>
            <View style={styles.nowBadge}><Text style={styles.nowBadgeText}>● NOW</Text></View>
          </View>
          <View style={styles.locationRow}>
            <View style={styles.locationRail}>
              <View style={styles.pickupDot}/>
              <View style={styles.railLine}/>
              <View style={styles.destinationDot}/>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.inputLabel}>PICKUP LOCATION</Text>
              <TextInput value={pickup} onChangeText={setPickup} style={styles.locationInput} placeholder="Enter pickup point" placeholderTextColor="#9AA5B1"/>
              <View style={styles.inputDivider}/>
              <Text style={styles.inputLabel}>DROP-OFF LOCATION</Text>
              <TextInput value={destination} onChangeText={setDestination} style={styles.locationInput} placeholder="Where to?" placeholderTextColor="#9AA5B1"/>
            </View>
          </View>
          <View style={styles.quickDestinations}>
            {["Bangalore Palace", "MG Road", "Indiranagar"].map((item) => (
              <TouchableOpacity key={item} style={styles.chip} onPress={() => setDestination(item)}>
                <Text style={styles.chipText}>{item}</Text>
              </TouchableOpacity>
            ))}
          </View>
          <PrimaryButton title="Find my ride  →" onPress={startSearch}/>
          <Text style={styles.disclaimer}>Demo estimates only. Live maps and pricing will be connected later.</Text>
        </View>

        <Text style={styles.sectionTitle}>Choose how you travel</Text>
        <View style={styles.featureRow}>
          <View style={styles.featureCard}>
            <Text style={styles.featureIcon}>🚘</Text>
            <Text style={styles.featureTitle}>Private ride</Text>
            <Text style={styles.featureText}>Your own vehicle and direct journey.</Text>
          </View>
          <View style={[styles.featureCard, styles.sharedFeature]}>
            <Text style={styles.featureIcon}>👥</Text>
            <Text style={styles.featureTitle}>Double sharing</Text>
            <Text style={styles.featureText}>Share with one compatible passenger and split the fare.</Text>
          </View>
        </View>

        <View style={styles.commuteCard}>
          <View style={{ flex: 1 }}>
            <Text style={styles.eyebrow}>SMART COMMUTE GROUPS</Text>
            <Text style={styles.commuteTitle}>Find regular travel partners</Text>
            <Text style={styles.bodyText}>Connect with people travelling towards the same office, college or daily destination.</Text>
          </View>
          <TouchableOpacity style={[styles.joinPill, commuteJoined && styles.joinedPill]} onPress={() => setCommuteJoined(!commuteJoined)}>
            <Text style={[styles.joinPillText, commuteJoined && { color: COLORS.green }]}>{commuteJoined ? "Joined ✓" : "Join"}</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.aboutPreview}>
          <Text style={styles.eyebrow}>WHY SMARTRIDE?</Text>
          <Text style={styles.aboutPreviewTitle}>A smarter way to move around your city.</Text>
          <Text style={styles.bodyText}>When two people are travelling in a similar direction, they should have the option to share one cab instead of booking two.</Text>
          <TouchableOpacity onPress={() => setPage("about")}><Text style={styles.textLink}>Learn about SmartRide  →</Text></TouchableOpacity>
        </View>
      </ScrollView>
    );
  }

  function renderOptions() {
    return (
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <TouchableOpacity onPress={() => setPage("home")}><Text style={styles.backLink}>‹  Back</Text></TouchableOpacity>
        <Text style={styles.pageTitle}>Choose your ride</Text>
        <Text style={styles.pageSubtitle}>Select private travel or request a shared ride.</Text>
        <View style={styles.routeSummary}>
          <Text style={styles.inputLabel}>YOUR ROUTE</Text>
          <Text style={styles.routeText}>●  {pickup}</Text>
          <Text style={styles.routeText}>│</Text>
          <Text style={styles.routeText}>●  {destination}</Text>
        </View>

        <TouchableOpacity onPress={() => setRideType("private")} style={[styles.rideOption, rideType === "private" && styles.selectedRide]}>
          <Text style={styles.rideEmoji}>🚘</Text>
          <View style={{ flex: 1 }}>
            <Text style={styles.rideName}>Private ride</Text>
            <Text style={styles.rideDescription}>A cab for your booking only</Text>
            <Text style={styles.rideMeta}>Direct trip • No sharing</Text>
          </View>
          <View style={styles.priceBlock}><Text style={styles.price}>{money(privateFare)}</Text><Text style={styles.perPerson}>estimated</Text></View>
          <View style={[styles.radio, rideType === "private" && styles.radioSelected]}/>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => setRideType("shared")} style={[styles.rideOption, rideType === "shared" && styles.selectedRide]}>
          <View style={styles.recommended}><Text style={styles.recommendedText}>SMART OPTION</Text></View>
          <Text style={styles.rideEmoji}>👥</Text>
          <View style={{ flex: 1 }}>
            <Text style={styles.rideName}>Double sharing</Text>
            <Text style={styles.rideDescription}>Share with one compatible passenger</Text>
            <Text style={styles.rideMeta}>Lower fare • Small detour possible</Text>
          </View>
          <View style={styles.priceBlock}><Text style={[styles.price, { color: COLORS.green }]}>{money(sharedFare)}</Text><Text style={styles.perPerson}>per person*</Text></View>
          <View style={[styles.radio, rideType === "shared" && styles.radioSelected]}/>
        </TouchableOpacity>

        <View style={styles.infoBox}>
          <Text style={styles.infoTitle}>How double sharing works</Text>
          <Text style={styles.infoText}>1. We look for one passenger travelling in a similar direction.</Text>
          <Text style={styles.infoText}>2. You review the proposed shared fare and wait estimate.</Text>
          <Text style={styles.infoText}>3. If no match is found, you can keep waiting or switch to a private ride.</Text>
        </View>
        <View style={styles.passengerControl}>
          <Text style={styles.rideName}>Passengers in your booking</Text>
          <View style={styles.counter}>
            <TouchableOpacity onPress={() => setPassengers(String(Math.max(1, Number(passengers)-1)))} style={styles.counterButton}><Text style={styles.counterText}>−</Text></TouchableOpacity>
            <Text style={styles.counterValue}>{passengers}</Text>
            <TouchableOpacity onPress={() => setPassengers(String(Math.min(2, Number(passengers)+1)))} style={styles.counterButton}><Text style={styles.counterText}>+</Text></TouchableOpacity>
          </View>
        </View>
        <PrimaryButton title={rideType === "shared" ? "Find a sharing partner  →" : "Continue with private ride  →"} onPress={() => rideType === "shared" ? joinPool() : confirmBooking()}/>
        <Text style={styles.disclaimer}>*Illustrative prototype fare. Final pricing depends on route, demand and trip conditions.</Text>
      </ScrollView>
    );
  }

  function renderMatching() {
    return (
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <TouchableOpacity onPress={() => setPage("options")}><Text style={styles.backLink}>‹  Back to ride options</Text></TouchableOpacity>
        <View style={styles.matchHero}>
          <Text style={{ fontSize: 42 }}>👥</Text>
          <Text style={styles.matchTitle}>{matched ? "A sharing partner was found!" : "Finding your sharing partner"}</Text>
          <Text style={styles.matchSub}>{matched ? "Review the proposed shared ride below." : "We are checking for another passenger travelling in a similar direction."}</Text>
          <View style={styles.searchTrack}><View style={[styles.searchTrackFill, matched && { width: "100%" }]}/></View>
          <Text style={styles.matchStatus}>{matched ? "MATCH FOUND • DEMO" : "SEARCHING NEAR YOUR ROUTE"}</Text>
        </View>
        <View style={styles.routeSummary}>
          <Text style={styles.inputLabel}>REQUEST DETAILS</Text>
          <Text style={styles.routeText}>Pickup: {pickup}</Text>
          <Text style={styles.routeText}>Destination: {destination}</Text>
          <Text style={styles.routeText}>Your group: {passengers} passenger(s)</Text>
        </View>
        {matched ? (
          <View style={styles.matchCard}>
            <View style={styles.matchPersonRow}><View style={styles.personAvatar}><Text>U</Text></View><View style={{ flex: 1 }}><Text style={styles.rideName}>You</Text><Text style={styles.bodyText}>Your ride request</Text></View><Text style={styles.checkMark}>✓</Text></View>
            <View style={styles.matchPersonRow}><View style={[styles.personAvatar, { backgroundColor: "#FCEBD5" }]}><Text>R</Text></View><View style={{ flex: 1 }}><Text style={styles.rideName}>Another passenger</Text><Text style={styles.bodyText}>Similar destination • Demo profile</Text></View><Text style={styles.checkMark}>✓</Text></View>
            <View style={styles.routeLockCard}>
              <View style={styles.rowBetween}>
                <Text style={styles.infoTitle}>Accepted stop sequence</Text>
                <Text style={styles.lockLabel}>🔒 ROUTE STOPS LOCKED</Text>
              </View>
              <Text style={styles.routeText}>1. {pickup} • Pickup</Text>
              <Text style={styles.routeText}>2. Malleshwaram • Shared passenger drop-off</Text>
              <Text style={styles.routeText}>3. Majestic • Final drop-off</Text>
              <Text style={styles.infoText}>The driver can take another road only if it still serves every accepted stop in order. A shortcut that skips a passenger stop is not allowed.</Text>
            </View>
            <View style={styles.farePanel}>
              <Text style={styles.inputLabel}>EXAMPLE DISTANCE-BASED FARE</Text>
              <Text style={styles.fareBreakdownText}>Common segment ({sharedDistance} km): {money(sharedSegmentFare)}, split between 2 passengers.</Text>
              <Text style={styles.fareBreakdownText}>Solo segment ({soloDistance} km): {money(soloSegmentFare)}, paid by the Majestic passenger.</Text>
              <View style={styles.fareDivider}/>
              <Text style={styles.fareBreakdownText}>Malleshwaram passenger: {money(malleshwaramFare)}</Text>
              <Text style={styles.fareBreakdownText}>Majestic passenger: {money(majesticFare)}</Text>
              <Text style={styles.bigFare}>{money(majesticFare)}</Text>
              <Text style={styles.bodyText}>Illustrative estimate for the passenger travelling to Majestic. The actual app needs map distance and live fare data.</Text>
            </View>
            <PrimaryButton title="Accept shared ride" onPress={confirmBooking}/>
          </View>
        ) : (
          <>
            <View style={styles.infoBox}>
              <Text style={styles.infoTitle}>Your waiting preferences</Text>
              <Text style={styles.infoText}>This demo uses a simulated matching result. A real version will compare pickup proximity, route overlap, departure time and available seats.</Text>
            </View>
            <PrimaryButton title="Simulate a matching passenger" onPress={simulateMatch}/>
            <TouchableOpacity style={styles.secondaryButton} onPress={() => { setRideType("private"); confirmBooking(); }}>
              <Text style={styles.secondaryButtonText}>Skip waiting and book privately</Text>
            </TouchableOpacity>
          </>
        )}
      </ScrollView>
    );
  }

  function renderConfirmed() {
    return (
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.confirmIcon}><Text style={{ fontSize: 38 }}>✓</Text></View>
        <Text style={styles.confirmTitle}>{rideType === "shared" && matched ? "Shared ride accepted" : "Ride request created"}</Text>
        <Text style={styles.pageSubtitle}>This is a prototype confirmation. No driver has been contacted and no payment has been made.</Text>
        <View style={styles.routeSummary}>
          <Text style={styles.inputLabel}>TRIP SUMMARY</Text>
          <Text style={styles.routeText}>Pickup: {pickup}</Text>
          <Text style={styles.routeText}>Destination: {destination}</Text>
          <Text style={styles.routeText}>Ride type: {rideType === "shared" && matched ? "Double sharing" : "Private"}</Text>
          <Text style={styles.routeText}>Estimated fare: {money(rideType === "shared" && matched ? sharedFare : privateFare)}</Text>
        </View>
        {rideType === "shared" && matched && (
          <View style={styles.monitorCard}>
            <View style={styles.rowBetween}>
              <Text style={styles.infoTitle}>Smart Ride Monitoring</Text>
              <Text style={styles.lockLabel}>{monitoringActive ? "DEMO MONITORING ON" : "MONITORING PAUSED"}</Text>
            </View>
            <Text style={styles.infoText}>Required stop order: Malleshwaram, then Majestic. Route changes must preserve both passenger stops.</Text>
            <Text style={[styles.monitorStatus, routeDeviation && { color: "#B45309" }]}>{routeDeviation ? "Demo alert: route deviation detected." : "Demo status: accepted stops remain in the planned sequence."}</Text>
            <TouchableOpacity style={styles.secondaryButton} onPress={() => setRouteDeviation(!routeDeviation)}>
              <Text style={styles.secondaryButtonText}>{routeDeviation ? "Clear demo alert" : "Simulate route deviation"}</Text>
            </TouchableOpacity>
          </View>
        )}
        <View style={styles.infoBox}>
          <Text style={styles.infoTitle}>Prototype limitations</Text>
          <Text style={styles.infoText}>This app simulates matching, fare allocation and route alerts. It does not connect to live maps, GPS, drivers, payments or a backend. Do not use it to arrange real rides.</Text>
        </View>
        <PrimaryButton title="Back to home" onPress={resetBooking}/>
      </ScrollView>
    );
  }

  function renderSmartTools() {
    return (
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.pageTitle}>SmartRide systems</Text>
        <Text style={styles.pageSubtitle}>The three systems that make shared rides fairer and more predictable.</Text>

        <View style={styles.toolCard}>
          <Text style={styles.toolIcon}>👥</Text>
          <Text style={styles.rideName}>A. Smart Commute Groups</Text>
          <Text style={styles.bodyText}>Build recurring groups for office, college and regular journeys. A real matching service should compare route overlap, departure time, pickup distance and available seats.</Text>
          <TouchableOpacity style={[styles.secondaryButton, commuteJoined && styles.joinedPill]} onPress={() => setCommuteJoined(!commuteJoined)}>
            <Text style={styles.secondaryButtonText}>{commuteJoined ? "Leave demo commute group" : "Join demo commute group"}</Text>
          </TouchableOpacity>
          <Text style={styles.disclaimer}>Demo only. This toggle does not create a real group or find other users.</Text>
        </View>

        <View style={styles.toolCard}>
          <Text style={styles.toolIcon}>₹</Text>
          <Text style={styles.rideName}>B. Fair Fare Engine</Text>
          <Text style={styles.bodyText}>Edit the example values to see how each passenger pays for the route segments they use.</Text>
          <Text style={styles.inputLabel}>TOTAL TRIP FARE (₹)</Text>
          <TextInput value={demoFareInput} onChangeText={setDemoFareInput} keyboardType="decimal-pad" style={styles.calculatorInput}/>
          <Text style={styles.inputLabel}>SHARED SEGMENT DISTANCE (KM)</Text>
          <TextInput value={sharedDistanceInput} onChangeText={setSharedDistanceInput} keyboardType="decimal-pad" style={styles.calculatorInput}/>
          <Text style={styles.inputLabel}>SOLO SEGMENT DISTANCE (KM)</Text>
          <TextInput value={soloDistanceInput} onChangeText={setSoloDistanceInput} keyboardType="decimal-pad" style={styles.calculatorInput}/>
          <View style={styles.fareDivider}/>
          <Text style={styles.fareBreakdownText}>Shared segment fare: {money(sharedSegmentFare)}. Each passenger pays {money(malleshwaramFare)}.</Text>
          <Text style={styles.fareBreakdownText}>Solo segment fare: {money(soloSegmentFare)}. The continuing passenger pays all of it.</Text>
          <View style={styles.fareLine}><Text style={styles.fareBreakdownText}>Malleshwaram passenger total</Text><Text style={styles.fareAmount}>{money(malleshwaramFare)}</Text></View>
          <View style={styles.fareLine}><Text style={styles.fareBreakdownText}>Majestic passenger total</Text><Text style={styles.fareAmount}>{money(majesticFare)}</Text></View>
          <Text style={styles.disclaimer}>Example assumes fare is proportional to distance and both passengers share the first segment. Real pricing must account for base fare, time, tolls, waiting and applicable rules.</Text>
        </View>

        <View style={styles.toolCard}>
          <Text style={styles.toolIcon}>🧭</Text>
          <Text style={styles.rideName}>C. Smart Ride Monitoring</Text>
          <Text style={styles.bodyText}>Required stops must remain in the accepted order. Drivers may use alternate roads for traffic, but must not skip a passenger's drop-off.</Text>
          <View style={styles.routeLockCard}>
            <Text style={styles.lockLabel}>🔒 ACCEPTED STOP ORDER</Text>
            <Text style={styles.routeText}>Pickup → Malleshwaram → Majestic</Text>
          </View>
          <TouchableOpacity style={styles.secondaryButton} onPress={() => { setMonitoringActive(!monitoringActive); setRouteDeviation(false); }}>
            <Text style={styles.secondaryButtonText}>{monitoringActive ? "Pause demo monitoring" : "Resume demo monitoring"}</Text>
          </TouchableOpacity>
          <Text style={styles.monitorStatus}>{monitoringActive ? "Demo monitoring is on. No GPS is connected." : "Demo monitoring is paused."}</Text>
          <TouchableOpacity style={styles.secondaryButton} onPress={() => setRouteDeviation(!routeDeviation)}>
            <Text style={styles.secondaryButtonText}>{routeDeviation ? "Clear simulated deviation" : "Simulate route deviation"}</Text>
          </TouchableOpacity>
          {routeDeviation && <Text style={styles.alertText}>DEMO ALERT: Route deviation detected. Notify the driver and affected passengers, then verify whether all accepted stops remain reachable.</Text>}
        </View>

        <View style={styles.infoBox}>
          <Text style={styles.infoTitle}>What still needs development?</Text>
          <Text style={styles.infoText}>FastAPI backend, PostgreSQL/PostGIS, real route and distance calculation, passenger and driver accounts, GPS tracking, notifications, identity verification, payments and operational safety processes.</Text>
        </View>
      </ScrollView>
    );
  }

  function renderAbout() {
    return (
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <TouchableOpacity onPress={() => setPage("home")}><Text style={styles.backLink}>‹  Back to home</Text></TouchableOpacity>
        <View style={styles.aboutHero}>
          <View style={styles.aboutLogo}><Text style={styles.aboutLogoText}>S</Text></View>
          <Text style={styles.aboutBrand}>SmartRide</Text>
          <Text style={styles.aboutTagline}>One city. One ride. Two ways to travel.</Text>
        </View>
        <Text style={styles.sectionTitle}>About the app</Text>
        <Text style={styles.bodyTextLarge}>SmartRide is a city ride-booking concept that gives passengers a choice between a private ride and an optional double-sharing ride.</Text>
        <Text style={styles.bodyText}>When two passengers are travelling along compatible routes at similar times, SmartRide aims to connect them so they can share one vehicle and split the journey cost.</Text>
        <View style={styles.aboutFeature}><Text style={styles.featureIcon}>🚘</Text><View style={{ flex: 1 }}><Text style={styles.rideName}>Private when you want it</Text><Text style={styles.bodyText}>Book a normal private ride whenever you prefer not to share.</Text></View></View>
        <View style={styles.aboutFeature}><Text style={styles.featureIcon}>👥</Text><View style={{ flex: 1 }}><Text style={styles.rideName}>Share when it suits you</Text><Text style={styles.bodyText}>Choose double sharing and accept a compatible passenger match.</Text></View></View>
        <View style={styles.aboutFeature}><Text style={styles.featureIcon}>🧭</Text><View style={{ flex: 1 }}><Text style={styles.rideName}>Route-aware matching</Text><Text style={styles.bodyText}>The planned system considers pickup locations, destinations, timing, detours and seat availability.</Text></View></View>
        <View style={styles.infoBox}>
          <Text style={styles.infoTitle}>Our goal</Text>
          <Text style={styles.infoText}>Make everyday city travel more affordable by helping compatible passengers share rides, while keeping private booking available.</Text>
        </View>
        <Text style={styles.disclaimer}>SmartRide is an independent prototype concept. It is not affiliated with Uber, Rapido or Ola.</Text>
      </ScrollView>
    );
  }

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.navy}/>
      {header}
      <View style={styles.content}>
        {page === "home" && renderHome()}
        {page === "options" && renderOptions()}
        {page === "matching" && renderMatching()}
        {page === "confirmed" && renderConfirmed()}
        {page === "tools" && renderSmartTools()}
        {page === "about" && renderAbout()}
      </View>
      <View style={styles.bottomNav}>
        <Tab label="Home" active={page === "home"} onPress={() => setPage("home")}/>
        <Tab label="Smart tools" active={page === "tools"} onPress={() => setPage("tools")}/>
        <Tab label="My rides" active={page === "confirmed"} onPress={() => page === "confirmed" ? setPage("confirmed") : Alert.alert("My rides", "Your ride history will be connected in the next phase.")}/>
        <Tab label="About" active={page === "about"} onPress={() => setPage("about")}/>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.navy },
  topBar: { height: 62, paddingHorizontal: 20, flexDirection: "row", alignItems: "center", justifyContent: "space-between", backgroundColor: COLORS.navy },
  brandRow: { flexDirection: "row", alignItems: "center", gap: 9 },
  logoMark: { width: 32, height: 32, borderRadius: 11, backgroundColor: COLORS.green, alignItems: "center", justifyContent: "center" },
  logoMarkText: { color: "white", fontWeight: "900", fontSize: 20 },
  brand: { color: "white", fontWeight: "800", fontSize: 21, letterSpacing: -0.7 },
  avatar: { width: 34, height: 34, borderRadius: 17, backgroundColor: COLORS.navy2, alignItems: "center", justifyContent: "center", borderWidth: 1, borderColor: "#34465B" },
  avatarText: { color: "white", fontWeight: "700" },
  content: { flex: 1, backgroundColor: "#F5F7F9" },
  scrollContent: { padding: 18, paddingBottom: 28 },
  hero: { backgroundColor: COLORS.navy, borderRadius: 22, padding: 22, marginBottom: 17, overflow: "hidden" },
  heroPill: { alignSelf: "flex-start", borderRadius: 20, backgroundColor: "#20374A", paddingHorizontal: 10, paddingVertical: 6, marginBottom: 17 },
  heroPillText: { color: "#8FE0C2", fontSize: 9, fontWeight: "800", letterSpacing: 1.1 },
  heroTitle: { color: "white", fontSize: 36, lineHeight: 39, fontWeight: "900", letterSpacing: -1.2 },
  heroSub: { color: "#C0CBD7", fontSize: 13, lineHeight: 20, marginTop: 12, maxWidth: 290 },
  heroStats: { flexDirection: "row", gap: 25, marginTop: 22 },
  statValue: { color: "white", fontWeight: "800", fontSize: 16 },
  statLabel: { color: "#AAB8C7", fontSize: 10, marginTop: 3 },
  statDivider: { width: 1, backgroundColor: "#425165" },
  bookingCard: { backgroundColor: "white", borderRadius: 20, padding: 17, marginBottom: 21, borderWidth: 1, borderColor: COLORS.line },
  cardHeadingRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 15 },
  sectionTitle: { fontSize: 18, color: COLORS.ink, fontWeight: "800", marginBottom: 12, letterSpacing: -0.4 },
  nowBadge: { backgroundColor: COLORS.pale, paddingHorizontal: 9, paddingVertical: 5, borderRadius: 12 },
  nowBadgeText: { color: COLORS.green, fontSize: 9, fontWeight: "900" },
  locationRow: { flexDirection: "row", gap: 13 },
  locationRail: { width: 14, alignItems: "center", paddingTop: 7 },
  pickupDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: COLORS.green },
  railLine: { height: 37, width: 1, backgroundColor: "#B7C3CD" },
  destinationDot: { width: 10, height: 10, backgroundColor: COLORS.orange, borderRadius: 2 },
  inputLabel: { fontSize: 9, fontWeight: "900", color: COLORS.muted, letterSpacing: 1 },
  locationInput: { height: 35, fontSize: 14, color: COLORS.ink, paddingVertical: 4, fontWeight: "600" },
  inputDivider: { height: 1, backgroundColor: COLORS.line, marginVertical: 8 },
  quickDestinations: { flexDirection: "row", flexWrap: "wrap", gap: 7, marginTop: 13, marginBottom: 16 },
  chip: { backgroundColor: "#F1F4F6", paddingHorizontal: 10, paddingVertical: 7, borderRadius: 15 },
  chipText: { fontSize: 10, color: "#526171", fontWeight: "600" },
  primaryButton: { backgroundColor: COLORS.green, minHeight: 49, borderRadius: 13, alignItems: "center", justifyContent: "center", paddingHorizontal: 14, marginTop: 10 },
  primaryButtonText: { color: "white", fontWeight: "800", fontSize: 14 },
  disclaimer: { color: "#8995A2", fontSize: 10, lineHeight: 15, marginTop: 10 },
  featureRow: { flexDirection: "row", gap: 10, marginBottom: 20 },
  featureCard: { flex: 1, backgroundColor: "white", borderRadius: 16, padding: 13, borderWidth: 1, borderColor: COLORS.line },
  sharedFeature: { backgroundColor: COLORS.pale, borderColor: "#CDEBDE" },
  featureIcon: { fontSize: 25, marginBottom: 9 },
  featureTitle: { color: COLORS.ink, fontWeight: "800", fontSize: 13 },
  featureText: { color: COLORS.muted, fontSize: 10, lineHeight: 15, marginTop: 5 },
  aboutPreview: { backgroundColor: "#EAF0F5", borderRadius: 18, padding: 17, marginBottom: 12 },
  eyebrow: { color: COLORS.green, fontSize: 9, fontWeight: "900", letterSpacing: 1.2 },
  aboutPreviewTitle: { color: COLORS.ink, fontWeight: "800", fontSize: 19, lineHeight: 24, marginTop: 8 },
  bodyText: { color: COLORS.muted, fontSize: 12, lineHeight: 18, marginTop: 5 },
  textLink: { color: COLORS.green, fontSize: 12, fontWeight: "800", marginTop: 13 },
  bottomNav: { height: 61, backgroundColor: "white", borderTopWidth: 1, borderTopColor: COLORS.line, flexDirection: "row", alignItems: "center", justifyContent: "space-around" },
  tab: { paddingHorizontal: 15, paddingVertical: 9, borderRadius: 18 },
  activeTab: { backgroundColor: COLORS.pale },
  tabText: { color: COLORS.muted, fontSize: 11, fontWeight: "700" },
  activeTabText: { color: COLORS.green },
  backLink: { color: COLORS.green, fontWeight: "800", fontSize: 13, marginBottom: 16 },
  pageTitle: { color: COLORS.ink, fontSize: 27, fontWeight: "900", letterSpacing: -0.8 },
  pageSubtitle: { color: COLORS.muted, fontSize: 12, lineHeight: 18, marginTop: 5, marginBottom: 18 },
  routeSummary: { backgroundColor: "white", borderRadius: 16, padding: 16, borderWidth: 1, borderColor: COLORS.line, marginBottom: 14 },
  routeText: { color: COLORS.ink, fontSize: 12, fontWeight: "600", marginTop: 9 },
  rideOption: { backgroundColor: "white", borderWidth: 1.5, borderColor: COLORS.line, borderRadius: 16, padding: 14, flexDirection: "row", alignItems: "center", gap: 10, marginBottom: 11, position: "relative" },
  selectedRide: { borderColor: COLORS.green, backgroundColor: "#F5FCF9" },
  rideEmoji: { fontSize: 27, width: 35 },
  rideName: { color: COLORS.ink, fontWeight: "800", fontSize: 13 },
  rideDescription: { color: "#536273", fontSize: 10, marginTop: 4 },
  rideMeta: { color: COLORS.muted, fontSize: 9, marginTop: 5 },
  priceBlock: { alignItems: "flex-end" },
  price: { color: COLORS.ink, fontWeight: "900", fontSize: 16 },
  perPerson: { color: COLORS.muted, fontSize: 9, marginTop: 2 },
  radio: { width: 16, height: 16, borderRadius: 8, borderWidth: 1.5, borderColor: "#A8B4BF", marginLeft: 2 },
  radioSelected: { borderWidth: 5, borderColor: COLORS.green },
  recommended: { position: "absolute", right: 10, top: -8, backgroundColor: COLORS.green, borderRadius: 8, paddingHorizontal: 7, paddingVertical: 3, zIndex: 1 },
  recommendedText: { color: "white", fontSize: 8, fontWeight: "900" },
  infoBox: { backgroundColor: "#EAF2F7", borderRadius: 15, padding: 15, marginVertical: 12 },
  infoTitle: { color: COLORS.ink, fontSize: 13, fontWeight: "800", marginBottom: 7 },
  infoText: { color: "#586879", fontSize: 11, lineHeight: 17, marginTop: 4 },
  passengerControl: { backgroundColor: "white", borderRadius: 14, padding: 13, flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginTop: 3 },
  counter: { flexDirection: "row", alignItems: "center", gap: 13 },
  counterButton: { width: 29, height: 29, borderRadius: 9, backgroundColor: "#EDF2F5", alignItems: "center", justifyContent: "center" },
  counterText: { color: COLORS.ink, fontSize: 18, fontWeight: "700" },
  counterValue: { color: COLORS.ink, fontWeight: "800" },
  matchHero: { backgroundColor: COLORS.navy, borderRadius: 20, padding: 22, alignItems: "center", marginBottom: 15 },
  matchTitle: { color: "white", fontWeight: "900", fontSize: 21, textAlign: "center", marginTop: 12 },
  matchSub: { color: "#C2CED9", fontSize: 12, textAlign: "center", lineHeight: 18, marginTop: 7 },
  searchTrack: { height: 6, width: "100%", backgroundColor: "#34475A", borderRadius: 4, marginTop: 21, overflow: "hidden" },
  searchTrackFill: { height: 6, width: "58%", backgroundColor: COLORS.green, borderRadius: 4 },
  matchStatus: { color: "#8FE0C2", fontSize: 9, fontWeight: "900", letterSpacing: 1, marginTop: 12 },
  matchCard: { backgroundColor: "white", borderRadius: 17, padding: 15, borderWidth: 1, borderColor: COLORS.line },
  matchPersonRow: { flexDirection: "row", alignItems: "center", gap: 11, paddingVertical: 9 },
  personAvatar: { width: 37, height: 37, borderRadius: 19, backgroundColor: COLORS.pale, alignItems: "center", justifyContent: "center" },
  checkMark: { color: COLORS.green, fontSize: 19, fontWeight: "900" },
  farePanel: { backgroundColor: COLORS.pale, borderRadius: 13, padding: 13, marginTop: 10 },
  bigFare: { color: COLORS.green, fontSize: 30, fontWeight: "900", marginTop: 4 },
  secondaryButton: { padding: 15, alignItems: "center" },
  secondaryButtonText: { color: COLORS.ink, fontSize: 12, fontWeight: "800" },
  confirmIcon: { width: 75, height: 75, borderRadius: 38, backgroundColor: COLORS.pale, alignItems: "center", justifyContent: "center", alignSelf: "center", marginTop: 25, marginBottom: 18 },
  confirmTitle: { color: COLORS.ink, fontSize: 25, fontWeight: "900", textAlign: "center" },
  aboutHero: { backgroundColor: COLORS.navy, borderRadius: 21, padding: 25, alignItems: "center", marginBottom: 23 },
  aboutLogo: { width: 58, height: 58, borderRadius: 19, backgroundColor: COLORS.green, alignItems: "center", justifyContent: "center" },
  aboutLogoText: { color: "white", fontSize: 36, fontWeight: "900" },
  aboutBrand: { color: "white", fontSize: 28, fontWeight: "900", marginTop: 12 },
  aboutTagline: { color: "#C0CBD7", fontSize: 12, marginTop: 5 },
  bodyTextLarge: { color: COLORS.ink, fontSize: 15, lineHeight: 23, fontWeight: "700", marginBottom: 8 },
  aboutFeature: { backgroundColor: "white", borderRadius: 15, padding: 14, flexDirection: "row", alignItems: "center", gap: 13, marginTop: 10, borderWidth: 1, borderColor: COLORS.line },
  commuteCard: { backgroundColor: "white", borderRadius: 16, padding: 15, borderWidth: 1, borderColor: COLORS.line, marginBottom: 17, flexDirection: "row", alignItems: "center", gap: 12 },
  commuteTitle: { color: COLORS.ink, fontSize: 15, fontWeight: "800", marginTop: 6 },
  joinPill: { backgroundColor: COLORS.green, borderRadius: 12, paddingHorizontal: 13, paddingVertical: 9 },
  joinedPill: { backgroundColor: "#DFF4EA" },
  joinPillText: { color: "white", fontSize: 11, fontWeight: "800" },
  toolCard: { backgroundColor: "white", borderRadius: 17, padding: 16, borderWidth: 1, borderColor: COLORS.line, marginBottom: 13 },
  toolIcon: { fontSize: 25, marginBottom: 8 },
  routeLockCard: { backgroundColor: "#F0F7F4", borderRadius: 13, padding: 13, marginTop: 10, marginBottom: 10 },
  rowBetween: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap" },
  lockLabel: { color: COLORS.green, fontSize: 9, fontWeight: "900", letterSpacing: 0.5 },
  fareBreakdownText: { color: "#526171", fontSize: 11, lineHeight: 17, marginTop: 5 },
  fareDivider: { height: 1, backgroundColor: "#CDE4D9", marginVertical: 8 },
  fareLine: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginTop: 7 },
  fareAmount: { color: COLORS.green, fontSize: 16, fontWeight: "900" },
  calculatorInput: { height: 42, borderWidth: 1, borderColor: COLORS.line, borderRadius: 10, paddingHorizontal: 12, color: COLORS.ink, marginTop: 6, marginBottom: 12, backgroundColor: "#FAFCFD" },
  monitorCard: { backgroundColor: "white", borderRadius: 16, padding: 15, borderWidth: 1, borderColor: COLORS.line, marginBottom: 13 },
  monitorStatus: { color: COLORS.green, fontSize: 11, fontWeight: "800", marginTop: 9 },
  alertText: { color: "#9A5B00", backgroundColor: "#FFF5E4", padding: 10, borderRadius: 9, fontSize: 11, lineHeight: 17, marginTop: 7 }
});
