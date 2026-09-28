/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from 'react';
import {
  Movie,
  Cinema,
  Showtime,
  Seat,
  Booking,
  Language,
  UserProfile,
} from './types';
import {
  MOVIES_DATA,
  COMING_SOON_MOVIES,
  CINEMAS_DATA,
  OFFERS_DATA,
} from './data/mockData';

// Components
import { CinematicIntro } from './components/CinematicIntro';
import { GoogleLoginModal } from './components/GoogleLoginModal';
import { Navbar } from './components/Navbar';
import { HeroBanner } from './components/HeroBanner';
import { DiscoverSection } from './components/DiscoverSection';
import { SearchModal } from './components/SearchModal';
import { LocationModal } from './components/LocationModal';
import { MovieDetailsModal } from './components/MovieDetailsModal';
import { ComingSoonSection } from './components/ComingSoonSection';
import { OffersSection } from './components/OffersSection';
import { MyTicketsModal } from './components/MyTicketsModal';

// Booking Flow Components
import { JourneySteps, JourneyStep } from './components/BookingFlow/JourneySteps';
import { CinemaSelector } from './components/BookingFlow/CinemaSelector';
import { DateSelector } from './components/BookingFlow/DateSelector';
import { TimeSelector } from './components/BookingFlow/TimeSelector';
import { SeatSelector } from './components/BookingFlow/SeatSelector';
import { StickyBookingSummary } from './components/BookingFlow/StickyBookingSummary';
import { BillSummaryModal } from './components/BookingFlow/BillSummaryModal';
import { CheckoutModal } from './components/BookingFlow/CheckoutModal';
import { PaymentProcessingModal } from './components/BookingFlow/PaymentProcessingModal';
import { PaymentSuccessModal } from './components/BookingFlow/PaymentSuccessModal';
import { DigitalTicketModal } from './components/BookingFlow/DigitalTicketModal';
import { SMSConfirmationModal } from './components/BookingFlow/SMSConfirmationModal';
import { EmailConfirmationModal } from './components/BookingFlow/EmailConfirmationModal';

export default function App() {
  // Opening & Auth Stages
  const [hasCompletedIntro, setHasCompletedIntro] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [user, setUser] = useState<UserProfile | null>(() => {
    const saved = localStorage.getItem('movieup_user');
    return saved ? JSON.parse(saved) : null;
  });

  // App Navigation & Location State
  const [activeNav, setActiveNav] = useState('discover');
  const [currentCity, setCurrentCity] = useState('Bengaluru');
  const [selectedLanguage, setSelectedLanguage] = useState<Language>('All');

  // Journey Flow State
  const [currentStep, setCurrentStep] = useState<JourneyStep>('DISCOVER');
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
  const [selectedCinema, setSelectedCinema] = useState<Cinema | null>(null);
  const [selectedDate, setSelectedDate] = useState<string>('30 Sep 2026');
  const [selectedShowtime, setSelectedShowtime] = useState<Showtime | null>(null);
  const [selectedSeatIds, setSelectedSeatIds] = useState<string[]>([]);
  const [appliedCouponCode, setAppliedCouponCode] = useState<string | null>(null);

  // Modals Visibility
  const [isLocationModalOpen, setIsLocationModalOpen] = useState(false);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const [movieForDetails, setMovieForDetails] = useState<Movie | null>(null);
  const [isBillSummaryOpen, setIsBillSummaryOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  const [isPaymentSuccessOpen, setIsPaymentSuccessOpen] = useState(false);
  const [latestBooking, setLatestBooking] = useState<Booking | null>(null);
  const [isTicketModalOpen, setIsTicketModalOpen] = useState(false);
  const [isSmsModalOpen, setIsSmsModalOpen] = useState(false);
  const [isEmailModalOpen, setIsEmailModalOpen] = useState(false);
  const [isMyTicketsOpen, setIsMyTicketsOpen] = useState(false);

  // Persistent Bookings History
  const [bookings, setBookings] = useState<Booking[]>(() => {
    const stored = localStorage.getItem('movieup_bookings');
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch (e) {
        return [];
      }
    }
    // Default initial seed ticket for instant demonstration in My Tickets
    return [
      {
        id: 'MU-928371',
        movieId: 'movie-celestial-odyssey',
        movieTitle: 'Celestial Odyssey',
        moviePoster: MOVIES_DATA[0].posterUrl,
        language: 'English',
        format: 'IMAX',
        cinemaId: 'cinema-pvr-orion',
        cinemaName: 'PVR INOX – Orion Mall',
        cinemaLocation: 'Rajajinagar, Bengaluru',
        date: '30 Sep 2026',
        time: '7:45 PM',
        screen: 'Screen 4',
        seats: ['A3', 'A4'],
        seatCategories: ['RECLINER', 'RECLINER'],
        ticketPriceTotal: 700,
        convenienceFee: 30,
        taxes: 35,
        discount: 0,
        totalPaid: 765,
        bookingTimestamp: Date.now() - 86400000,
        paymentMethod: 'UPI (GPay)',
        paymentStatus: 'Successful',
        userEmail: 'rohangowdan82@gmail.com',
      },
    ];
  });

  // Save bookings to localStorage
  useEffect(() => {
    localStorage.setItem('movieup_bookings', JSON.stringify(bookings));
  }, [bookings]);

  // Save user profile
  useEffect(() => {
    if (user) {
      localStorage.setItem('movieup_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('movieup_user');
    }
  }, [user]);

  // Handle intro completion
  const handleIntroComplete = () => {
    setHasCompletedIntro(true);
    if (!user) {
      setIsLoginModalOpen(true);
    }
  };

  // Login handler
  const handleLoginSuccess = (profile: UserProfile) => {
    setUser(profile);
    setIsLoginModalOpen(false);
  };

  // Build auditorium seating
  const currentBasePrice = selectedShowtime ? selectedShowtime.basePrice : 350;
  const auditoriumSeats: Seat[] = useMemo(() => {
    const rows = ['A', 'B', 'C', 'D', 'E', 'F', 'G'];
    const seatsList: Seat[] = [];

    // Pre-seed realistic occupied seats
    const occupiedSet = new Set(['A1', 'A2', 'C4', 'C5', 'C6', 'D7', 'E2', 'F9', 'G5']);

    rows.forEach((row) => {
      let category: 'RECLINER' | 'PREMIUM' | 'CLASSIC' = 'CLASSIC';
      let price = currentBasePrice;

      if (row === 'A' || row === 'B') {
        category = 'RECLINER';
        price = currentBasePrice + 200;
      } else if (row === 'C' || row === 'D') {
        category = 'PREMIUM';
        price = currentBasePrice;
      } else {
        category = 'CLASSIC';
        price = Math.max(180, currentBasePrice - 100);
      }

      for (let col = 1; col <= 10; col++) {
        const id = `${row}${col}`;
        const isOccupied = occupiedSet.has(id);
        const isSelected = selectedSeatIds.includes(id);

        seatsList.push({
          id,
          row,
          col,
          category,
          price,
          status: isOccupied ? 'occupied' : isSelected ? 'selected' : 'available',
        });
      }
    });

    return seatsList;
  }, [currentBasePrice, selectedSeatIds]);

  // Toggle seat selection
  const handleToggleSeat = (seatId: string) => {
    if (selectedSeatIds.includes(seatId)) {
      setSelectedSeatIds(selectedSeatIds.filter((id) => id !== seatId));
    } else {
      if (selectedSeatIds.length >= 8) {
        alert('You can select a maximum of 8 seats per booking.');
        return;
      }
      setSelectedSeatIds([...selectedSeatIds, seatId]);
    }
  };

  // Generate showtimes for selected cinema & movie
  const showtimes: Showtime[] = useMemo(() => {
    const cinemaId = selectedCinema ? selectedCinema.id : 'cinema-pvr-orion';
    const movieId = selectedMovie ? selectedMovie.id : MOVIES_DATA[0].id;

    return [
      {
        id: `${cinemaId}-${movieId}-1000`,
        cinemaId,
        movieId,
        time: '10:00 AM',
        screen: 'Screen 2',
        format: '2D',
        soundSystem: 'Dolby Atmos 5.1',
        basePrice: 240,
        status: 'available',
      },
      {
        id: `${cinemaId}-${movieId}-1315`,
        cinemaId,
        movieId,
        time: '1:15 PM',
        screen: 'Screen 1',
        format: '3D',
        soundSystem: 'Dolby Atmos 7.1',
        basePrice: 300,
        status: 'available',
      },
      {
        id: `${cinemaId}-${movieId}-1630`,
        cinemaId,
        movieId,
        time: '4:30 PM',
        screen: 'Screen 3',
        format: '4DX',
        soundSystem: 'Acoustic Soundstage',
        basePrice: 420,
        status: 'limited',
      },
      {
        id: `${cinemaId}-${movieId}-1945`,
        cinemaId,
        movieId,
        time: '7:45 PM',
        screen: 'Screen 4',
        format: 'IMAX',
        soundSystem: 'IMAX 12-Track Digital',
        basePrice: 350,
        status: 'available',
      },
      {
        id: `${cinemaId}-${movieId}-2230`,
        cinemaId,
        movieId,
        time: '10:30 PM',
        screen: 'Screen 4',
        format: 'IMAX',
        soundSystem: 'IMAX 12-Track Digital',
        basePrice: 350,
        status: 'limited',
      },
    ];
  }, [selectedCinema, selectedMovie]);

  // Set default showtime when showtimes list changes
  useEffect(() => {
    if (showtimes.length > 0 && !selectedShowtime) {
      setSelectedShowtime(showtimes[3]); // 7:45 PM default
    }
  }, [showtimes, selectedShowtime]);

  // Price calculations
  const subtotal = useMemo(() => {
    return selectedSeatIds.reduce((sum, id) => {
      const seat = auditoriumSeats.find((s) => s.id === id);
      return sum + (seat ? seat.price : currentBasePrice);
    }, 0);
  }, [selectedSeatIds, auditoriumSeats, currentBasePrice]);

  const convenienceFee = selectedSeatIds.length > 0 ? 30 : 0;
  const taxes = selectedSeatIds.length > 0 ? 35 : 0;

  const discount = useMemo(() => {
    if (!appliedCouponCode) return 0;
    const offer = OFFERS_DATA.find((o) => o.code === appliedCouponCode);
    if (!offer) return 0;
    if (subtotal < offer.minAmount) return 0;
    return offer.discountAmount;
  }, [appliedCouponCode, subtotal]);

  const grandTotal = Math.max(0, subtotal + convenienceFee + taxes - discount);

  // Apply Coupon Code
  const handleApplyCoupon = (code: string): boolean => {
    const offer = OFFERS_DATA.find((o) => o.code.toUpperCase() === code.toUpperCase());
    if (offer) {
      setAppliedCouponCode(offer.code);
      return true;
    }
    return false;
  };

  // Booking Flow Transitions
  const handleStartBookingForMovie = (movie: Movie) => {
    setSelectedMovie(movie);
    // Find best cinema in current city
    const cityCinema = CINEMAS_DATA.find((c) => c.city === currentCity) || CINEMAS_DATA[0];
    setSelectedCinema(cityCinema);
    setSelectedSeatIds(['A3', 'A4']); // default convenient selection
    setCurrentStep('SELECT');
    window.scrollTo({ top: 400, behavior: 'smooth' });
  };

  const handleSelectCinemaForMovie = (movie: Movie) => {
    setSelectedMovie(movie);
    setCurrentStep('LOCATE');
    window.scrollTo({ top: 300, behavior: 'smooth' });
  };

  const handleCinemaSelected = (cinema: Cinema) => {
    setSelectedCinema(cinema);
    if (!selectedMovie) {
      setSelectedMovie(MOVIES_DATA[0]);
    }
    setCurrentStep('SELECT');
    window.scrollTo({ top: 400, behavior: 'smooth' });
  };

  // Continue to checkout
  const handleProceedToBill = () => {
    if (selectedSeatIds.length === 0) {
      alert('Please select at least 1 seat to continue.');
      return;
    }
    setIsBillSummaryOpen(true);
  };

  const handleBillContinueToPayment = () => {
    setIsBillSummaryOpen(false);
    setIsCheckoutOpen(true);
  };

  // Confirm payment & launch animation
  const handleConfirmPayment = (paymentMethod: string) => {
    setIsCheckoutOpen(false);
    setIsProcessingPayment(true);

    setTimeout(() => {
      setIsProcessingPayment(false);
      setIsPaymentSuccessOpen(true);

      // Create new confirmed booking object
      const newBookingId = `MU-${Math.floor(100000 + Math.random() * 900000)}`;
      const confirmedBooking: Booking = {
        id: newBookingId,
        movieId: selectedMovie?.id || MOVIES_DATA[0].id,
        movieTitle: selectedMovie?.title || MOVIES_DATA[0].title,
        moviePoster: selectedMovie?.posterUrl || MOVIES_DATA[0].posterUrl,
        language: selectedMovie?.primaryLanguage || 'English',
        format: selectedShowtime?.format || 'IMAX',
        cinemaId: selectedCinema?.id || CINEMAS_DATA[0].id,
        cinemaName: selectedCinema?.name || CINEMAS_DATA[0].name,
        cinemaLocation: `${selectedCinema?.area || 'Rajajinagar'}, ${selectedCinema?.city || currentCity}`,
        date: selectedDate,
        time: selectedShowtime?.time || '7:45 PM',
        screen: selectedShowtime?.screen || 'Screen 4',
        seats: [...selectedSeatIds],
        seatCategories: selectedSeatIds.map((id) => {
          const s = auditoriumSeats.find((seat) => seat.id === id);
          return s ? s.category : 'PREMIUM';
        }),
        ticketPriceTotal: subtotal,
        convenienceFee,
        taxes,
        discount,
        totalPaid: grandTotal,
        bookingTimestamp: Date.now(),
        paymentMethod,
        paymentStatus: 'Successful',
        userEmail: user?.email || 'rohangowdan82@gmail.com',
      };

      setLatestBooking(confirmedBooking);
      setBookings((prev) => [confirmedBooking, ...prev]);
    }, 1800);
  };

  // Payment success completed -> open digital ticket
  const handlePaymentSuccessAnimationDone = () => {
    setIsPaymentSuccessOpen(false);
    setIsTicketModalOpen(true);
  };

  // Reset to home after booking
  const handleBackToHome = () => {
    setIsTicketModalOpen(false);
    setCurrentStep('DISCOVER');
    setSelectedSeatIds([]);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#050509] text-white font-sans selection:bg-rose-500/30 selection:text-rose-200">
      {/* 1. Cinematic Opening Intro Animation */}
      {!hasCompletedIntro && <CinematicIntro onComplete={handleIntroComplete} />}

      {/* 2. Google Login Experience Modal */}
      <GoogleLoginModal
        isOpen={isLoginModalOpen}
        onLoginSuccess={handleLoginSuccess}
        onClose={() => setIsLoginModalOpen(false)}
        canDismiss={hasCompletedIntro}
      />

      {/* Top Navigation Bar */}
      <Navbar
        currentCity={currentCity}
        onOpenLocationModal={() => setIsLocationModalOpen(true)}
        onOpenSearchModal={() => setIsSearchModalOpen(true)}
        onOpenMyTickets={() => setIsMyTicketsOpen(true)}
        onOpenLoginModal={() => setIsLoginModalOpen(true)}
        user={user}
        onLogout={() => setUser(null)}
        ticketCount={bookings.length}
        activeNav={activeNav}
        onNavClick={(nav) => {
          setActiveNav(nav);
          if (nav === 'discover' || nav === 'movies') {
            setCurrentStep('DISCOVER');
            const el = document.getElementById('discover');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          } else if (nav === 'cinemas') {
            setCurrentStep('LOCATE');
            window.scrollTo({ top: 250, behavior: 'smooth' });
          } else if (nav === 'coming-soon') {
            const el = document.getElementById('coming-soon');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          } else if (nav === 'offers') {
            const el = document.getElementById('offers');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }
        }}
      />

      {/* Main Content Area */}
      <main className="pb-24">
        {/* Hero Section */}
        {currentStep === 'DISCOVER' && (
          <HeroBanner
            movie={MOVIES_DATA[0]}
            onBookTickets={handleStartBookingForMovie}
            onViewDetails={(m) => setMovieForDetails(m)}
          />
        )}

        {/* 4-Step User Journey Navigation Bar */}
        <div className={`py-6 md:py-8 ${currentStep === 'DISCOVER' ? '-mt-8 relative z-20' : 'pt-28'}`}>
          <JourneySteps
            currentStep={currentStep}
            onStepClick={(step) => {
              setCurrentStep(step);
              window.scrollTo({ top: 300, behavior: 'smooth' });
            }}
          />
        </div>

        {/* STEP 1: DISCOVER MOVIES */}
        {currentStep === 'DISCOVER' && (
          <>
            <DiscoverSection
              movies={MOVIES_DATA}
              selectedLanguage={selectedLanguage}
              onSelectLanguage={(lang) => setSelectedLanguage(lang)}
              onBookTickets={handleStartBookingForMovie}
              onViewDetails={(m) => setMovieForDetails(m)}
              onOpenCinemaView={() => setCurrentStep('LOCATE')}
            />

            <ComingSoonSection movies={COMING_SOON_MOVIES} />

            <OffersSection
              onSelectOfferCode={(code) => {
                setAppliedCouponCode(code);
                alert(`Applied offer ${code}! It will automatically reflect on your next ticket booking.`);
              }}
            />
          </>
        )}

        {/* STEP 2: LOCATE CINEMAS */}
        {currentStep === 'LOCATE' && (
          <div className="max-w-7xl mx-auto px-4 md:px-8 py-6 space-y-8">
            <CinemaSelector
              cinemas={CINEMAS_DATA}
              selectedCinema={selectedCinema}
              onSelectCinema={handleCinemaSelected}
              currentCity={currentCity}
              onOpenLocationModal={() => setIsLocationModalOpen(true)}
            />
          </div>
        )}

        {/* STEP 3 & 4: SELECT (Movie, Date, Time & Seats) */}
        {(currentStep === 'SELECT' || currentStep === 'PAY') && (
          <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 space-y-8">
            {/* Active Movie & Cinema Badge Banner */}
            <div className="bg-[#0e0e1a] border border-white/10 rounded-3xl p-5 md:p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <img
                  src={selectedMovie?.posterUrl || MOVIES_DATA[0].posterUrl}
                  alt={selectedMovie?.title}
                  className="w-16 h-22 object-cover rounded-xl shadow-lg border border-white/10 shrink-0"
                />
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 border border-rose-500/30">
                      {selectedShowtime?.format || 'IMAX'}
                    </span>
                    <span className="text-xs text-neutral-400">
                      {selectedMovie?.primaryLanguage} &bull; {selectedMovie?.duration}
                    </span>
                  </div>
                  <h3 className="font-cinzel text-xl md:text-2xl font-bold text-white">
                    {selectedMovie?.title || MOVIES_DATA[0].title}
                  </h3>
                  <p className="text-xs text-neutral-300 flex items-center gap-1.5">
                    <span className="text-rose-400 font-semibold">{selectedCinema?.name}</span>
                    <span className="text-white/30">&bull;</span>
                    <span className="text-neutral-400">{selectedCinema?.area}, {selectedCinema?.city}</span>
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setCurrentStep('LOCATE')}
                  className="px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-neutral-300 hover:text-white border border-white/10 text-xs font-semibold transition-colors cursor-pointer"
                >
                  Change Cinema
                </button>
                <button
                  type="button"
                  onClick={() => setCurrentStep('DISCOVER')}
                  className="px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-neutral-300 hover:text-white border border-white/10 text-xs font-semibold transition-colors cursor-pointer"
                >
                  Change Movie
                </button>
              </div>
            </div>

            {/* Date Selector */}
            <DateSelector
              selectedDate={selectedDate}
              onSelectDate={(d) => setSelectedDate(d)}
            />

            {/* Time Selector */}
            <TimeSelector
              showtimes={showtimes}
              selectedShowtime={selectedShowtime}
              onSelectShowtime={(st) => setSelectedShowtime(st)}
            />

            {/* Seating & Sticky Summary Layout */}
            <div className="flex flex-col lg:flex-row gap-8 items-start">
              <div className="flex-1 w-full">
                <SeatSelector
                  seats={auditoriumSeats}
                  selectedSeatIds={selectedSeatIds}
                  onToggleSeat={handleToggleSeat}
                  basePrice={selectedShowtime?.basePrice || 350}
                />
              </div>

              {selectedCinema && selectedMovie && selectedShowtime && (
                <StickyBookingSummary
                  movie={selectedMovie}
                  cinema={selectedCinema}
                  selectedDate={selectedDate}
                  showtime={selectedShowtime}
                  selectedSeatIds={selectedSeatIds}
                  subtotal={subtotal}
                  convenienceFee={convenienceFee}
                  taxes={taxes}
                  discount={discount}
                  total={grandTotal}
                  onProceedToBill={handleProceedToBill}
                />
              )}
            </div>
          </div>
        )}
      </main>

      {/* Modals & Dialogs */}
      {/* Search Modal */}
      <SearchModal
        isOpen={isSearchModalOpen}
        onClose={() => setIsSearchModalOpen(false)}
        movies={MOVIES_DATA}
        cinemas={CINEMAS_DATA}
        onSelectMovie={(m) => {
          handleStartBookingForMovie(m);
        }}
        onSelectCinema={(c) => {
          handleCinemaSelected(c);
        }}
      />

      {/* Location Modal */}
      <LocationModal
        isOpen={isLocationModalOpen}
        onClose={() => setIsLocationModalOpen(false)}
        currentCity={currentCity}
        onSelectCity={(city) => setCurrentCity(city)}
      />

      {/* Movie Details Modal */}
      <MovieDetailsModal
        movie={movieForDetails}
        onClose={() => setMovieForDetails(null)}
        onBookTickets={(m) => {
          setMovieForDetails(null);
          handleStartBookingForMovie(m);
        }}
        onSelectCinemaForMovie={(m) => {
          setMovieForDetails(null);
          handleSelectCinemaForMovie(m);
        }}
        allMovies={MOVIES_DATA}
        onSelectRelatedMovie={(rel) => setMovieForDetails(rel)}
      />

      {/* Bill Before Payment Modal */}
      {selectedMovie && selectedCinema && selectedShowtime && (
        <BillSummaryModal
          isOpen={isBillSummaryOpen}
          onClose={() => setIsBillSummaryOpen(false)}
          movie={selectedMovie}
          cinema={selectedCinema}
          selectedDate={selectedDate}
          showtime={selectedShowtime}
          selectedSeatIds={selectedSeatIds}
          subtotal={subtotal}
          convenienceFee={convenienceFee}
          taxes={taxes}
          discount={discount}
          total={grandTotal}
          onApplyCoupon={handleApplyCoupon}
          appliedCouponCode={appliedCouponCode}
          onContinueToPayment={handleBillContinueToPayment}
        />
      )}

      {/* Checkout Modal */}
      {selectedMovie && selectedCinema && selectedShowtime && (
        <CheckoutModal
          isOpen={isCheckoutOpen}
          onClose={() => setIsCheckoutOpen(false)}
          movie={selectedMovie}
          cinema={selectedCinema}
          selectedDate={selectedDate}
          showtime={selectedShowtime}
          selectedSeatIds={selectedSeatIds}
          total={grandTotal}
          onConfirmPayment={handleConfirmPayment}
        />
      )}

      {/* Payment Processing Spinner */}
      <PaymentProcessingModal
        isOpen={isProcessingPayment}
        total={grandTotal}
      />

      {/* Payment Success Animation */}
      <PaymentSuccessModal
        isOpen={isPaymentSuccessOpen}
        onAnimationComplete={handlePaymentSuccessAnimationDone}
      />

      {/* Digital Admission Ticket Modal */}
      {latestBooking && isTicketModalOpen && (
        <DigitalTicketModal
          booking={latestBooking}
          onBackToHome={handleBackToHome}
          onViewMyTickets={() => {
            setIsTicketModalOpen(false);
            setIsMyTicketsOpen(true);
          }}
          onOpenSmsPreview={() => setIsSmsModalOpen(true)}
          onOpenEmailPreview={() => setIsEmailModalOpen(true)}
        />
      )}

      {/* SMS Confirmation Preview */}
      {latestBooking && (
        <SMSConfirmationModal
          isOpen={isSmsModalOpen}
          onClose={() => setIsSmsModalOpen(false)}
          booking={latestBooking}
        />
      )}

      {/* Email Confirmation Preview */}
      {latestBooking && (
        <EmailConfirmationModal
          isOpen={isEmailModalOpen}
          onClose={() => setIsEmailModalOpen(false)}
          booking={latestBooking}
        />
      )}

      {/* My Tickets History Modal */}
      <MyTicketsModal
        isOpen={isMyTicketsOpen}
        onClose={() => setIsMyTicketsOpen(false)}
        bookings={bookings}
        onViewTicket={(b) => {
          setLatestBooking(b);
          setIsTicketModalOpen(true);
        }}
        onExploreMovies={() => {
          setCurrentStep('DISCOVER');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      {/* Footer */}
      <footer className="border-t border-white/5 bg-[#050509] py-12 px-4 md:px-8 text-neutral-400 text-xs">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <span className="font-cinzel text-xl font-bold tracking-[0.2em] text-white">
              MOVIEUP
            </span>
            <p className="text-[11px] text-neutral-500">
              Futuristic, cinematic premium movie-ticket booking platform.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 text-[11px]">
            <button
              type="button"
              onClick={() => {
                setHasCompletedIntro(false);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="text-rose-400 hover:text-rose-300 underline underline-offset-2 cursor-pointer"
            >
              Replay Cinematic Intro
            </button>
            <span className="text-white/20">&bull;</span>
            <span>24/7 Concierge Support</span>
            <span className="text-white/20">&bull;</span>
            <span>IMAX &amp; Dolby Certified Screens</span>
            <span className="text-white/20">&bull;</span>
            <span>Demo Cinema Booking System</span>
          </div>

          <div className="text-[11px] text-neutral-500 font-mono">
            &copy; 2026 MOVIEUP CINEMA SYSTEMS. ALL RIGHTS RESERVED.
          </div>
        </div>
      </footer>
    </div>
  );
}
