import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { Flight, FlightFormData } from '../../types/flight';
import { XMarkIcon } from '@heroicons/react/24/outline';
import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';

// Popular flight routes/cities
const POPULAR_CITIES = [
  { name: 'New York', code: 'JFK', country: 'USA' },
  { name: 'London', code: 'LHR', country: 'UK' },
  { name: 'Paris', code: 'CDG', country: 'France' },
  { name: 'Tokyo', code: 'NRT', country: 'Japan' },
  { name: 'Sydney', code: 'SYD', country: 'Australia' },
  { name: 'Dubai', code: 'DXB', country: 'UAE' },
  { name: 'Singapore', code: 'SIN', country: 'Singapore' },
  { name: 'Bangkok', code: 'BKK', country: 'Thailand' },
  { name: 'Kathmandu', code: 'KTM', country: 'Nepal' },
  { name: 'Istanbul', code: 'IST', country: 'Turkey' },
  { name: 'Berlin', code: 'BER', country: 'Germany' },
  { name: 'Amsterdam', code: 'AMS', country: 'Netherlands' },
  { name: 'Rome', code: 'FCO', country: 'Italy' },
  { name: 'Barcelona', code: 'BCN', country: 'Spain' },
  { name: 'Madrid', code: 'MAD', country: 'Spain' },
  { name: 'Moscow', code: 'SVO', country: 'Russia' },
  { name: 'Toronto', code: 'YYZ', country: 'Canada' },
  { name: 'Los Angeles', code: 'LAX', country: 'USA' },
  { name: 'San Francisco', code: 'SFO', country: 'USA' },
  { name: 'Boston', code: 'BOS', country: 'USA' }
];

const flightSchema = yup.object({
  flightNumber: yup.string().required('Flight number is required'),
  airline: yup.string().required('Airline is required'),
  aircraft: yup.string().required('Aircraft is required'),
  departure: yup.object({
    airport: yup.string().required('Departure airport is required'),
    city: yup.string().required('Departure city is required'),
    country: yup.string().required('Departure country is required'),
    datetime: yup.string().required('Departure time is required'),
  }),
  arrival: yup.object({
    airport: yup.string().required('Arrival airport is required'),
    city: yup.string().required('Arrival city is required'),
    country: yup.string().required('Arrival country is required'),
    datetime: yup.string()
      .required('Arrival time is required')
      .test(
        'is-after-departure',
        'Arrival time must be after departure time',
        function(value) {
          return !this.parent.departure?.datetime || new Date(value) > new Date(this.parent.departure.datetime);
        }
      ),
  }),
  duration: yup.number().positive('Duration must be positive').required('Duration is required'),
  fares: yup.object({
    economy: yup.number().min(0, 'Economy fare must be 0 or more').required('Required'),
    business: yup.number().min(0, 'Business fare must be 0 or more').required('Required'),
    firstClass: yup.number().min(0, 'First class fare must be 0 or more').required('Required'),
  }),
  availableSeats: yup.object({
    economy: yup.number().integer('Must be a whole number').min(0, 'Must be 0 or more').required('Required'),
    business: yup.number().integer('Must be a whole number').min(0, 'Must be 0 or more').required('Required'),
    firstClass: yup.number().integer('Must be a whole number').min(0, 'Must be 0 or more').required('Required'),
  }),
  status: yup.string().oneOf(['scheduled', 'delayed', 'departed', 'arrived', 'cancelled']),
});

interface FlightFormProps {
  initialData?: Partial<Flight>;
  onSubmit: (data: FlightFormData) => Promise<void> | void;
  onCancel: () => void;
  isLoading?: boolean;
}

export const FlightForm = ({
  initialData,
  onSubmit,
  onCancel,
  isLoading = false,
}: FlightFormProps) => {
  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
    setValue,
    watch,
  } = useForm<FlightFormData>({
    resolver: yupResolver(flightSchema),
    defaultValues: {
      flightNumber: '',
      airline: '',
      aircraft: '',
      departure: {
        airport: '',
        city: '',
        country: '',
        datetime: new Date().toISOString().slice(0, 16),
      },
      arrival: {
        airport: '',
        city: '',
        country: '',
        datetime: new Date(Date.now() + 3600000).toISOString().slice(0, 16), // 1 hour later
      },
      duration: 60, // Default to 60 minutes
      fares: {
        economy: 100,
        business: 300,
        firstClass: 600,
      },
      availableSeats: {
        economy: 100,
        business: 30,
        firstClass: 10,
      },
      status: 'scheduled',
      ...initialData,
    },
  });

  // State for city modal dialogs
  const [showDepartureModal, setShowDepartureModal] = useState(false);
  const [showArrivalModal, setShowArrivalModal] = useState(false);
  const [departureSearch, setDepartureSearch] = useState('');
  const [arrivalSearch, setArrivalSearch] = useState('');

  // Calculate duration when departure or arrival times change
  const departureTime = watch('departure.datetime');
  const arrivalTime = watch('arrival.datetime');

  useEffect(() => {
    if (departureTime && arrivalTime) {
      const depTime = new Date(departureTime).getTime();
      const arrTime = new Date(arrivalTime).getTime();
      if (arrTime > depTime) {
        const durationInMinutes = Math.round((arrTime - depTime) / (1000 * 60));
        setValue('duration', durationInMinutes, { shouldValidate: true });
      }
    }
  }, [departureTime, arrivalTime, setValue]);

  const renderInput = ({
    name,
    label,
    type = 'text',
    step,
  }: {
    name: string;
    label: string;
    type?: string;
    step?: string;
  }) => (
    <div className="mb-4">
      <label className="block text-sm font-medium text-gray-700 mb-1">
        {label}
      </label>
      <Controller
        name={name as any}
        control={control}
        render={({ field }) => (
          <input
            {...field}
            type={type}
            step={step}
            className={`mt-1 block w-full rounded-md border border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm` +
              (getErrorFor(name) ? ' border-red-500' : '')}
          />
        )}
      />
      {getErrorFor(name) && (
        <p className="mt-1 text-sm text-red-600">
          {getErrorFor(name)?.message as any}
        </p>
      )}
    </div>
  );

  // helper to get nested errors by dotted path
  function getErrorFor(path: string) {
    const parts = path.split('.');
    let current: any = errors;
    for (const p of parts) {
      if (!current) return undefined;
      current = current[p];
    }
    return current;
  }

  const handleFormSubmit = async (data: FlightFormData) => {
    try {
      // Format dates to ISO string
      const formattedData: any = {
        ...data,
        departure: {
          ...data.departure,
          datetime: new Date(data.departure.datetime).toISOString(),
        },
        arrival: {
          ...data.arrival,
          datetime: new Date(data.arrival.datetime).toISOString(),
        },
        // ensure numeric fields are numbers
        duration: Number(data.duration),
        fares: {
          economy: Number((data as any).fares?.economy),
          business: Number((data as any).fares?.business),
          firstClass: Number((data as any).fares?.firstClass),
        },
        availableSeats: {
          economy: Number((data as any).availableSeats?.economy),
          business: Number((data as any).availableSeats?.business),
          firstClass: Number((data as any).availableSeats?.firstClass),
        }
      };

      await onSubmit(formattedData);
    } catch (error) {
      console.error('Error submitting flight:', error);
      toast.error('Failed to save flight. Please try again.');
    }
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6">
      {Object.keys(errors).length > 0 && (
        <div className="bg-red-50 border-l-4 border-red-400 p-4 mb-4">
          <div className="flex">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-red-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-3">
              <p className="text-sm text-red-700">
                Please fix the errors in the form before submitting.
              </p>
            </div>
          </div>
        </div>
      )}
      <div className="bg-white shadow overflow-hidden sm:rounded-lg p-6">
        <h3 className="text-lg font-medium leading-6 text-gray-900 mb-6">
          Flight Details
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {renderInput({ name: 'flightNumber', label: 'Flight Number' })}
          {renderInput({ name: 'airline', label: 'Airline' })}
          {renderInput({ name: 'aircraft', label: 'Aircraft' })}
          {renderInput({
            name: 'departure.datetime',
            label: 'Departure Time',
            type: 'datetime-local',
          })}
          {renderInput({
            name: 'arrival.datetime',
            label: 'Arrival Time',
            type: 'datetime-local',
          })}
          {renderInput({
            name: 'duration',
            label: 'Duration (minutes)',
            type: 'number',
          })}
        </div>

        <div className="mt-8 border-t border-gray-200 pt-6">
          <h3 className="text-lg font-medium leading-6 text-gray-900 mb-6">
            Departure
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <button
              type="button"
              onClick={() => setShowDepartureModal(true)}
              className="col-span-3 md:col-span-2 px-4 py-2 bg-blue-50 border border-blue-300 rounded-lg text-left hover:bg-blue-100 transition"
            >
              {watch('departure.city') ? (
                <div className="font-medium text-gray-900">
                  {watch('departure.city')} ({watch('departure.airport')}) - {watch('departure.country')}
                </div>
              ) : (
                <div className="text-gray-500">Select Departure City</div>
              )}
            </button>
            {renderInput({ name: 'departure.datetime', label: 'Departure Time', type: 'datetime-local' })}
          </div>
        </div>

        <div className="mt-8 border-t border-gray-200 pt-6">
          <h3 className="text-lg font-medium leading-6 text-gray-900 mb-6">
            Arrival
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <button
              type="button"
              onClick={() => setShowArrivalModal(true)}
              className="col-span-3 md:col-span-2 px-4 py-2 bg-blue-50 border border-blue-300 rounded-lg text-left hover:bg-blue-100 transition"
            >
              {watch('arrival.city') ? (
                <div className="font-medium text-gray-900">
                  {watch('arrival.city')} ({watch('arrival.airport')}) - {watch('arrival.country')}
                </div>
              ) : (
                <div className="text-gray-500">Select Arrival City</div>
              )}
            </button>
            {renderInput({ name: 'arrival.datetime', label: 'Arrival Time', type: 'datetime-local' })}
          </div>
        </div>

        <div className="mt-8 border-t border-gray-200 pt-6">
          <h3 className="text-lg font-medium leading-6 text-gray-900 mb-6">
            Fares (USD)
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {renderInput({
              name: 'fares.economy',
              label: 'Economy Fare',
              type: 'number',
              step: '0.01',
            })}
            {renderInput({
              name: 'fares.business',
              label: 'Business Fare',
              type: 'number',
              step: '0.01',
            })}
            {renderInput({
              name: 'fares.firstClass',
              label: 'First Class Fare',
              type: 'number',
              step: '0.01',
            })}
          </div>
        </div>

        <div className="mt-8 border-t border-gray-200 pt-6">
          <h3 className="text-lg font-medium leading-6 text-gray-900 mb-6">
            Available Seats
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {renderInput({
              name: 'availableSeats.economy',
              label: 'Economy Seats',
              type: 'number',
            })}
            {renderInput({
              name: 'availableSeats.business',
              label: 'Business Seats',
              type: 'number',
            })}
            {renderInput({
              name: 'availableSeats.firstClass',
              label: 'First Class Seats',
              type: 'number',
            })}
          </div>
        </div>

        <div className="mt-8 border-t border-gray-200 pt-6 flex justify-end space-x-3">
          <button
            type="button"
            onClick={onCancel}
            disabled={isSubmitting}
            className="px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isSubmitting || isLoading}
            className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting || isLoading ? 'Saving...' : 'Save Flight'}
          </button>
        </div>
      </div>

      {/* Departure City Modal */}
      {showDepartureModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full mx-4 max-h-96 overflow-y-auto">
            <div className="p-4 border-b border-gray-200 sticky top-0 bg-white">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-lg font-medium text-gray-900">Select Departure City</h3>
                <button
                  type="button"
                  onClick={() => {
                    setShowDepartureModal(false);
                    setDepartureSearch('');
                  }}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ✕
                </button>
              </div>
              <input
                type="text"
                placeholder="Search cities..."
                value={departureSearch}
                onChange={(e) => setDepartureSearch(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="p-4">
              {POPULAR_CITIES.filter(
                (city) =>
                  city.name.toLowerCase().includes(departureSearch.toLowerCase()) ||
                  city.code.toLowerCase().includes(departureSearch.toLowerCase())
              ).map((city) => (
                <button
                  key={city.code}
                  type="button"
                  onClick={() => {
                    setValue('departure.city', city.name);
                    setValue('departure.airport', city.code);
                    setValue('departure.country', city.country);
                    setShowDepartureModal(false);
                    setDepartureSearch('');
                  }}
                  className="w-full text-left px-3 py-2 mb-2 rounded-lg hover:bg-blue-50 transition"
                >
                  <div className="font-medium text-gray-900">{city.name}</div>
                  <div className="text-sm text-gray-500">{city.code} - {city.country}</div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Arrival City Modal */}
      {showArrivalModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full mx-4 max-h-96 overflow-y-auto">
            <div className="p-4 border-b border-gray-200 sticky top-0 bg-white">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-lg font-medium text-gray-900">Select Arrival City</h3>
                <button
                  type="button"
                  onClick={() => {
                    setShowArrivalModal(false);
                    setArrivalSearch('');
                  }}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ✕
                </button>
              </div>
              <input
                type="text"
                placeholder="Search cities..."
                value={arrivalSearch}
                onChange={(e) => setArrivalSearch(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="p-4">
              {POPULAR_CITIES.filter(
                (city) =>
                  city.name.toLowerCase().includes(arrivalSearch.toLowerCase()) ||
                  city.code.toLowerCase().includes(arrivalSearch.toLowerCase())
              ).map((city) => (
                <button
                  key={city.code}
                  type="button"
                  onClick={() => {
                    setValue('arrival.city', city.name);
                    setValue('arrival.airport', city.code);
                    setValue('arrival.country', city.country);
                    setShowArrivalModal(false);
                    setArrivalSearch('');
                  }}
                  className="w-full text-left px-3 py-2 mb-2 rounded-lg hover:bg-blue-50 transition"
                >
                  <div className="font-medium text-gray-900">{city.name}</div>
                  <div className="text-sm text-gray-500">{city.code} - {city.country}</div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </form>
  );
};

export default FlightForm;
