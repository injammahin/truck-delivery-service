import { bookingServices, fleet, timeSlots } from "@/data"

/**
 * Bookings are stored in the visitor's browser (localStorage) so booking → tracking works end to end
 * without a backend. Swap these functions for API calls when a server is added.
 */
const KEY = "bb_bookings"

export function getBookings() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || []
  } catch {
    return []
  }
}

function setBookings(list) {
  localStorage.setItem(KEY, JSON.stringify(list))
  window.dispatchEvent(new Event("bb-bookings"))
}

export function saveBooking(b) {
  setBookings([b, ...getBookings().filter((x) => x.id !== b.id)])
}

export function cancelBooking(id) {
  setBookings(getBookings().map((b) => (b.id === id ? { ...b, status: "cancelled" } : b)))
}

export function findBooking(id) {
  const key = String(id || "").trim().toUpperCase()
  return getBookings().find((b) => b.id.toUpperCase() === key)
}

const DEMO = {
  id: "BB-48213",
  demo: true,
  service: "standard",
  vehicle: "box26",
  from: { address: "2100 Ross Ave", zip: "75201" },
  to: { address: "1701 Wynkoop St", zip: "80202" },
  date: null,
  slot: timeSlots[3],
  total: 1874,
}

const fmt = (d) => d.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })
const startHour = (slot) => {
  const h = +(slot.match(/\d+/) || [9])[0]
  return h < 7 ? h + 12 : h
}

/** Builds a tracking view (status, progress, timeline) for a booking ID. */
export function getTracking(id) {
  const key = String(id || "").trim().toUpperCase()
  if (!key) return null
  let b = findBooking(key)
  if (!b && key === DEMO.id) {
    const d = new Date()
    b = { ...DEMO, date: d.toISOString().slice(0, 10) }
  }
  if (!b) return null

  const svc = bookingServices.find((s) => s.id === b.service) || bookingServices[0]
  const veh = fleet.find((f) => f.id === b.vehicle) || fleet[1]
  const appt = new Date(`${b.date}T12:00:00`)
  appt.setHours(startHour(b.slot), 0, 0, 0)
  const now = new Date()
  const hoursTo = (appt - now) / 36e5

  let stage // 0 booked · 1 driver assigned · 2 picked up · 3 out for delivery · 4 delivered
  if (b.demo) stage = 3
  else if (hoursTo > 24) stage = 1
  else if (hoursTo > 4) stage = 2
  else if (hoursTo > -2) stage = 3
  else stage = 4

  const cancelled = b.status === "cancelled"
  const steps = [
    { key: "booked", title: "Booking confirmed", place: "Online", time: b.createdAt ? fmt(new Date(b.createdAt)) : "Yesterday" },
    { key: "assigned", title: "Driver & truck assigned", place: `${veh.name} · vetted driver`, time: "Within 2 hrs of booking" },
    { key: "picked", title: "Picked up", place: `${b.from.address || "Pickup"} · ${b.from.zip}`, time: b.demo ? "Today · 7:40 AM" : fmt(new Date(appt.getTime() - 864e5)) },
    { key: "out", title: "Out for delivery", place: `En route to ${b.to.zip}`, time: b.demo ? "Today · 9:42 AM" : fmt(appt) },
    { key: "delivered", title: "Delivered & signed", place: `${b.to.address || "Drop-off"} · ${b.to.zip}`, time: `${fmt(appt)} · ${b.slot}` },
  ].map((s, i) => ({ ...s, done: !cancelled && i <= stage, current: !cancelled && i === stage }))

  const labels = ["Confirmed", "Driver assigned", "Picked up", "Out for delivery", "Delivered"]
  return {
    booking: b,
    service: svc,
    vehicle: veh,
    appointment: `${fmt(appt)} · ${b.slot}`,
    stage,
    cancelled,
    status: cancelled ? "Cancelled" : labels[stage],
    progress: cancelled ? 0 : [8, 25, 50, 72, 100][stage],
    steps,
  }
}
