import React, { useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { format, parseISO } from 'date-fns';
import {
  Box,
  Button,
  FormControl,
  FormLabel,
  Input,
  Select,
  VStack,
  HStack,
  Text,
  useToast,
  SimpleGrid,
  IconButton,
  Divider,
  useDisclosure,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalFooter,
  ModalBody,
  ModalCloseButton,
} from '@chakra-ui/react';
import { AddIcon, DeleteIcon } from '@chakra-ui/icons';
import { Flight, FlightFormData, Location } from '../../types/flight';

const locationSchema = yup.object().shape({
  airport: yup.string().required('Airport is required'),
  city: yup.string().required('City is required'),
  country: yup.string().required('Country is required'),
  terminal: yup.string(),
  gate: yup.string(),
  datetime: yup.string().required('Date and time is required'),
});

const flightSchema = yup.object().shape({
  flightNumber: yup.string().required('Flight number is required'),
  airline: yup.string().required('Airline is required'),
  aircraft: yup.string().required('Aircraft is required'),
  departure: locationSchema.required('Departure information is required'),
  arrival: locationSchema.required('Arrival information is required'),
  duration: yup.number().min(1, 'Duration must be at least 1 minute').required('Duration is required'),
  fares: yup.object({
    economy: yup.number().min(0, 'Must be 0 or more').required('Required'),
    business: yup.number().min(0, 'Must be 0 or more').required('Required'),
    firstClass: yup.number().min(0, 'Must be 0 or more').required('Required'),
  }).required(),
  availableSeats: yup.object({
    economy: yup.number().min(0, 'Must be 0 or more').required('Required'),
    business: yup.number().min(0, 'Must be 0 or more').required('Required'),
    firstClass: yup.number().min(0, 'Must be 0 or more').required('Required'),
  }).required(),
  status: yup.string().oneOf(['scheduled', 'delayed', 'departed', 'arrived', 'cancelled']).default('scheduled'),
  stops: yup.array().of(locationSchema),
});

interface FlightFormProps {
  initialData?: Flight;
  onSubmit: (data: FlightFormData) => Promise<void>;
  isSubmitting: boolean;
  onCancel: () => void;
}

const FlightForm: React.FC<FlightFormProps> = ({
  initialData,
  onSubmit,
  isSubmitting,
  onCancel,
}) => {
  const toast = useToast();
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [stops, setStops] = React.useState<Partial<Location>[]>([]);
  const [editingStopIndex, setEditingStopIndex] = React.useState<number | null>(null);
  const [isStopModalOpen, setIsStopModalOpen] = React.useState(false);

  const defaultValues: FlightFormData = {
    flightNumber: '',
    airline: '',
    aircraft: '',
    departure: {
      airport: '',
      city: '',
      country: '',
      terminal: '',
      gate: '',
      datetime: new Date().toISOString(),
    },
    arrival: {
      airport: '',
      city: '',
      country: '',
      terminal: '',
      gate: '',
      datetime: new Date(Date.now() + 3600000).toISOString(), // 1 hour from now
    },
    duration: 60, // 1 hour in minutes
    fares: {
      economy: 0,
      business: 0,
      firstClass: 0,
    },
    availableSeats: {
      economy: 0,
      business: 0,
      firstClass: 0,
    },
    status: 'scheduled',
    stops: [],
  };

  const {
    control,
    handleSubmit,
    formState: { errors },
    reset,
    watch,
    setValue,
  } = useForm<FlightFormData>({
    resolver: yupResolver(flightSchema),
    defaultValues: initialData ? {
      ...initialData,
      departure: {
        ...initialData.departure,
        datetime: format(new Date(initialData.departure.datetime), "yyyy-MM-dd'T'HH:mm"),
      },
      arrival: {
        ...initialData.arrival,
        datetime: format(new Date(initialData.arrival.datetime), "yyyy-MM-dd'T'HH:mm"),
      },
      stops: initialData.stops?.map(stop => ({
        ...stop,
        datetime: format(new Date(stop.datetime), "yyyy-MM-dd'T'HH:mm"),
      })) || [],
    } : defaultValues,
  });

  const departureTime = watch('departure.datetime');
  const arrivalTime = watch('arrival.datetime');

  // Calculate duration when either departure or arrival time changes
  useEffect(() => {
    if (departureTime && arrivalTime) {
      const depTime = new Date(departureTime).getTime();
      const arrTime = new Date(arrivalTime).getTime();
      const duration = Math.round((arrTime - depTime) / (1000 * 60)); // in minutes
      
      if (duration > 0) {
        setValue('duration', duration);
      }
    }
  }, [departureTime, arrivalTime, setValue]);

  const handleAddStop = () => {
    setStops([...stops, {
      airport: '',
      city: '',
      country: '',
      terminal: '',
      gate: '',
      datetime: '',
    }]);
    setEditingStopIndex(stops.length);
    setIsStopModalOpen(true);
  };

  const handleEditStop = (index: number) => {
    setEditingStopIndex(index);
    setIsStopModalOpen(true);
  };

  const handleSaveStop = (stopData: Location) => {
    if (editingStopIndex !== null) {
      const updatedStops = [...stops];
      updatedStops[editingStopIndex] = stopData;
      setStops(updatedStops);
      setValue('stops', updatedStops as any);
      setIsStopModalOpen(false);
    }
  };

  const handleRemoveStop = (index: number) => {
    const updatedStops = stops.filter((_, i) => i !== index);
    setStops(updatedStops);
    setValue('stops', updatedStops as any);
  };

  const formatDuration = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}h ${mins}m`;
  };

  const onSubmitHandler = async (data: FlightFormData) => {
    try {
      // Convert datetime strings to ISO strings for the API
      const formattedData = {
        ...data,
        departure: {
          ...data.departure,
          datetime: new Date(data.departure.datetime).toISOString(),
        },
        arrival: {
          ...data.arrival,
          datetime: new Date(data.arrival.datetime).toISOString(),
        },
        stops: data.stops?.map(stop => ({
          ...stop,
          datetime: new Date(stop.datetime).toISOString(),
        })) || [],
      };
      
      await onSubmit(formattedData);
    } catch (error) {
      toast({
        title: 'Error',
        description: error instanceof Error ? error.message : 'Failed to save flight',
        status: 'error',
        duration: 5000,
        isClosable: true,
      });
    }
  };

  return (
    <Box as="form" onSubmit={handleSubmit(onSubmitHandler)} p={4}>
      <VStack spacing={6}>
        {/* Flight Basic Info */}
        <SimpleGrid columns={{ base: 1, md: 3 }} spacing={4} w="100%">
          <FormControl isInvalid={!!errors.flightNumber}>
            <FormLabel>Flight Number</FormLabel>
            <Controller
              name="flightNumber"
              control={control}
              render={({ field }) => <Input {...field} placeholder="e.g., AA123" />}
            />
            {errors.flightNumber && (
              <Text color="red.500" fontSize="sm">{errors.flightNumber.message}</Text>
            )}
          </FormControl>

          <FormControl isInvalid={!!errors.airline}>
            <FormLabel>Airline</FormLabel>
            <Controller
              name="airline"
              control={control}
              render={({ field }) => <Input {...field} placeholder="e.g., American Airlines" />}
            />
            {errors.airline && (
              <Text color="red.500" fontSize="sm">{errors.airline.message}</Text>
            )}
          </FormControl>

          <FormControl isInvalid={!!errors.aircraft}>
            <FormLabel>Aircraft</FormLabel>
            <Controller
              name="aircraft"
              control={control}
              render={({ field }) => <Input {...field} placeholder="e.g., Boeing 737" />}
            />
            {errors.aircraft && (
              <Text color="red.500" fontSize="sm">{errors.aircraft.message}</Text>
            )}
          </FormControl>
        </SimpleGrid>

        <Divider />

        {/* Departure & Arrival */}
        <SimpleGrid columns={{ base: 1, md: 2 }} spacing={6} w="100%">
          <Box>
            <Text fontSize="lg" fontWeight="bold" mb={4}>Departure</Text>
            <LocationForm
              prefix="departure"
              control={control}
              errors={errors.departure as any}
            />
            <FormControl mt={4} isInvalid={!!errors.duration}>
              <FormLabel>Departure Time</FormLabel>
              <Controller
                name="departure.datetime"
                control={control}
                render={({ field }) => (
                  <Input
                    type="datetime-local"
                    {...field}
                    min={new Date().toISOString().slice(0, 16)}
                  />
                )}
              />
            </FormControl>
          </Box>

          <Box>
            <Text fontSize="lg" fontWeight="bold" mb={4}>Arrival</Text>
            <LocationForm
              prefix="arrival"
              control={control}
              errors={errors.arrival as any}
            />
            <FormControl mt={4} isInvalid={!!errors.duration}>
              <FormLabel>Arrival Time</FormLabel>
              <Controller
                name="arrival.datetime"
                control={control}
                render={({ field }) => (
                  <Input
                    type="datetime-local"
                    {...field}
                    min={departureTime || new Date().toISOString().slice(0, 16)}
                  />
                )}
              />
            </FormControl>
          </Box>
        </SimpleGrid>

        <FormControl isInvalid={!!errors.duration}>
          <FormLabel>Duration: {formatDuration(watch('duration') || 0)}</FormLabel>
          <Input type="hidden" {...control.register('duration')} />
        </FormControl>

        <Divider />

        {/* Fares */}
        <Box w="100%">
          <Text fontSize="lg" fontWeight="bold" mb={4}>Fares</Text>
          <SimpleGrid columns={{ base: 1, md: 3 }} spacing={4}>
            <FormControl isInvalid={!!errors.fares?.economy}>
              <FormLabel>Economy ($)</FormLabel>
              <Controller
                name="fares.economy"
                control={control}
                render={({ field }) => (
                  <Input
                    type="number"
                    step="0.01"
                    min="0"
                    {...field}
                    onChange={(e) => field.onChange(parseFloat(e.target.value) || 0)}
                  />
                )}
              />
              {errors.fares?.economy && (
                <Text color="red.500" fontSize="sm">{errors.fares.economy.message}</Text>
              )}
            </FormControl>

            <FormControl isInvalid={!!errors.fares?.business}>
              <FormLabel>Business ($)</FormLabel>
              <Controller
                name="fares.business"
                control={control}
                render={({ field }) => (
                  <Input
                    type="number"
                    step="0.01"
                    min="0"
                    {...field}
                    onChange={(e) => field.onChange(parseFloat(e.target.value) || 0)}
                  />
                )}
              />
              {errors.fares?.business && (
                <Text color="red.500" fontSize="sm">{errors.fares.business.message}</Text>
              )}
            </FormControl>

            <FormControl isInvalid={!!errors.fares?.firstClass}>
              <FormLabel>First Class ($)</FormLabel>
              <Controller
                name="fares.firstClass"
                control={control}
                render={({ field }) => (
                  <Input
                    type="number"
                    step="0.01"
                    min="0"
                    {...field}
                    onChange={(e) => field.onChange(parseFloat(e.target.value) || 0)}
                  />
                )}
              />
              {errors.fares?.firstClass && (
                <Text color="red.500" fontSize="sm">{errors.fares.firstClass.message}</Text>
              )}
            </FormControl>
          </SimpleGrid>
        </Box>

        <Divider />

        {/* Available Seats */}
        <Box w="100%">
          <Text fontSize="lg" fontWeight="bold" mb={4}>Available Seats</Text>
          <SimpleGrid columns={{ base: 1, md: 3 }} spacing={4}>
            <FormControl isInvalid={!!errors.availableSeats?.economy}>
              <FormLabel>Economy Seats</FormLabel>
              <Controller
                name="availableSeats.economy"
                control={control}
                render={({ field }) => (
                  <Input
                    type="number"
                    min="0"
                    {...field}
                    onChange={(e) => field.onChange(parseInt(e.target.value) || 0)}
                  />
                )}
              />
              {errors.availableSeats?.economy && (
                <Text color="red.500" fontSize="sm">{errors.availableSeats.economy.message}</Text>
              )}
            </FormControl>

            <FormControl isInvalid={!!errors.availableSeats?.business}>
              <FormLabel>Business Seats</FormLabel>
              <Controller
                name="availableSeats.business"
                control={control}
                render={({ field }) => (
                  <Input
                    type="number"
                    min="0"
                    {...field}
                    onChange={(e) => field.onChange(parseInt(e.target.value) || 0)}
                  />
                )}
              />
              {errors.availableSeats?.business && (
                <Text color="red.500" fontSize="sm">{errors.availableSeats.business.message}</Text>
              )}
            </FormControl>

            <FormControl isInvalid={!!errors.availableSeats?.firstClass}>
              <FormLabel>First Class Seats</FormLabel>
              <Controller
                name="availableSeats.firstClass"
                control={control}
                render={({ field }) => (
                  <Input
                    type="number"
                    min="0"
                    {...field}
                    onChange={(e) => field.onChange(parseInt(e.target.value) || 0)}
                  />
                )}
              />
              {errors.availableSeats?.firstClass && (
                <Text color="red.500" fontSize="sm">{errors.availableSeats.firstClass.message}</Text>
              )}
            </FormControl>
          </SimpleGrid>
        </Box>

        <Divider />

        {/* Stops */}
        <Box w="100%">
          <HStack justifyContent="space-between" mb={4}>
            <Text fontSize="lg" fontWeight="bold">Stops</Text>
            <Button
              leftIcon={<AddIcon />}
              colorScheme="blue"
              size="sm"
              onClick={handleAddStop}
            >
              Add Stop
            </Button>
          </HStack>

          {stops.length === 0 ? (
            <Text color="gray.500" fontStyle="italic">No stops added</Text>
          ) : (
            <VStack align="stretch" spacing={2}>
              {stops.map((stop, index) => (
                <HStack
                  key={index}
                  p={3}
                  borderWidth={1}
                  borderRadius="md"
                  justifyContent="space-between"
                >
                  <Box>
                    <Text fontWeight="medium">
                      {stop.airport} ({stop.city}, {stop.country})
                    </Text>
                    <Text fontSize="sm" color="gray.500">
                      {stop.datetime ? format(parseISO(stop.datetime as string), 'PPpp') : 'No date'}
                      {stop.terminal && ` • Terminal ${stop.terminal}`}
                      {stop.gate && ` • Gate ${stop.gate}`}
                    </Text>
                  </Box>
                  <HStack>
                    <Button
                      size="sm"
                      onClick={() => handleEditStop(index)}
                    >
                      Edit
                    </Button>
                    <IconButton
                      aria-label="Remove stop"
                      icon={<DeleteIcon />}
                      size="sm"
                      colorScheme="red"
                      variant="ghost"
                      onClick={() => handleRemoveStop(index)}
                    />
                  </HStack>
                </HStack>
              ))}
            </VStack>
          )}
        </Box>

        <Divider />

        {/* Status */}
        <FormControl isInvalid={!!errors.status} w="100%" maxW="300px">
          <FormLabel>Status</FormLabel>
          <Controller
            name="status"
            control={control}
            render={({ field }) => (
              <Select {...field}>
                <option value="scheduled">Scheduled</option>
                <option value="delayed">Delayed</option>
                <option value="departed">Departed</option>
                <option value="arrived">Arrived</option>
                <option value="cancelled">Cancelled</option>
              </Select>
            )}
          />
          {errors.status && (
            <Text color="red.500" fontSize="sm">{errors.status.message}</Text>
          )}
        </FormControl>

        {/* Form Actions */}
        <HStack spacing={4} justifyContent="flex-end" w="100%" pt={4}>
          <Button onClick={onCancel} variant="outline">
            Cancel
          </Button>
          <Button
            type="submit"
            colorScheme="blue"
            isLoading={isSubmitting}
            loadingText="Saving..."
          >
            {initialData ? 'Update Flight' : 'Create Flight'}
          </Button>
        </HStack>
      </VStack>

      {/* Stop Modal */}
      <StopModal
        isOpen={isStopModalOpen}
        onClose={() => setIsStopModalOpen(false)}
        onSave={handleSaveStop}
        initialData={editingStopIndex !== null ? stops[editingStopIndex] : undefined}
      />
    </Box>
  );
};

// Helper component for location inputs
const LocationForm = ({ prefix, control, errors }: { prefix: string; control: any; errors: any }) => (
  <>
    <FormControl isInvalid={!!errors?.airport} mb={3}>
      <FormLabel>Airport</FormLabel>
      <Controller
        name={`${prefix}.airport` as any}
        control={control}
        render={({ field }) => <Input {...field} placeholder="e.g., JFK" />}
      />
      {errors?.airport && (
        <Text color="red.500" fontSize="sm">{errors.airport.message}</Text>
      )}
    </FormControl>

    <FormControl isInvalid={!!errors?.city} mb={3}>
      <FormLabel>City</FormLabel>
      <Controller
        name={`${prefix}.city` as any}
        control={control}
        render={({ field }) => <Input {...field} placeholder="e.g., New York" />}
      />
      {errors?.city && (
        <Text color="red.500" fontSize="sm">{errors.city.message}</Text>
      )}
    </FormControl>

    <FormControl isInvalid={!!errors?.country} mb={3}>
      <FormLabel>Country</FormLabel>
      <Controller
        name={`${prefix}.country` as any}
        control={control}
        render={({ field }) => <Input {...field} placeholder="e.g., United States" />}
      />
      {errors?.country && (
        <Text color="red.500" fontSize="sm">{errors.country.message}</Text>
      )}
    </FormControl>

    <SimpleGrid columns={2} spacing={4}>
      <FormControl isInvalid={!!errors?.terminal}>
        <FormLabel>Terminal</FormLabel>
        <Controller
          name={`${prefix}.terminal` as any}
          control={control}
          render={({ field }) => <Input {...field} placeholder="e.g., 1" />}
        />
      </FormControl>

      <FormControl isInvalid={!!errors?.gate}>
        <FormLabel>Gate</FormLabel>
        <Controller
          name={`${prefix}.gate` as any}
          control={control}
          render={({ field }) => <Input {...field} placeholder="e.g., A12" />}
        />
      </FormControl>
    </SimpleGrid>
  </>
);

// Stop Modal Component
interface StopModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: Location) => void;
  initialData?: Partial<Location>;
}

const StopModal: React.FC<StopModalProps> = ({ isOpen, onClose, onSave, initialData }) => {
  const { control, handleSubmit, reset } = useForm<Location>({
    defaultValues: {
      airport: initialData?.airport || '',
      city: initialData?.city || '',
      country: initialData?.country || '',
      terminal: initialData?.terminal || '',
      gate: initialData?.gate || '',
      datetime: initialData?.datetime || new Date().toISOString().slice(0, 16),
    },
  });

  const onSubmit = (data: Location) => {
    onSave(data);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="lg">
      <ModalOverlay />
      <ModalContent as="form" onSubmit={handleSubmit(onSubmit)}>
        <ModalHeader>Add Stop</ModalHeader>
        <ModalCloseButton />
        <ModalBody>
          <VStack spacing={4}>
            <FormControl>
              <FormLabel>Airport</FormLabel>
              <Controller
                name="airport"
                control={control}
                rules={{ required: 'Airport is required' }}
                render={({ field }) => <Input {...field} placeholder="e.g., LAX" />}
              />
            </FormControl>

            <FormControl>
              <FormLabel>City</FormLabel>
              <Controller
                name="city"
                control={control}
                rules={{ required: 'City is required' }}
                render={({ field }) => <Input {...field} placeholder="e.g., Los Angeles" />}
              />
            </FormControl>

            <FormControl>
              <FormLabel>Country</FormLabel>
              <Controller
                name="country"
                control={control}
                rules={{ required: 'Country is required' }}
                render={({ field }) => <Input {...field} placeholder="e.g., United States" />}
              />
            </FormControl>

            <SimpleGrid columns={2} spacing={4} w="100%">
              <FormControl>
                <FormLabel>Terminal</FormLabel>
                <Controller
                  name="terminal"
                  control={control}
                  render={({ field }) => <Input {...field} placeholder="e.g., 1" />}
                />
              </FormControl>

              <FormControl>
                <FormLabel>Gate</FormLabel>
                <Controller
                  name="gate"
                  control={control}
                  render={({ field }) => <Input {...field} placeholder="e.g., B7" />}
                />
              </FormControl>
            </SimpleGrid>

            <FormControl w="100%">
              <FormLabel>Arrival Time</FormLabel>
              <Controller
                name="datetime"
                control={control}
                rules={{ required: 'Arrival time is required' }}
                render={({ field }) => (
                  <Input
                    type="datetime-local"
                    {...field}
                    min={new Date().toISOString().slice(0, 16)}
                  />
                )}
              />
            </FormControl>
          </VStack>
        </ModalBody>

        <ModalFooter>
          <Button variant="outline" mr={3} onClick={onClose}>
            Cancel
          </Button>
          <Button colorScheme="blue" type="submit">
            Save Stop
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
};

export default FlightForm;
