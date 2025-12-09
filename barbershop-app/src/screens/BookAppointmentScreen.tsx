import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { RootStackParamList, Service, Barber } from '../types';
import { Button, Card } from '../components';
import { SERVICES, BARBERS, TIME_SLOTS } from '../constants/mockData';
import { COLORS, SPACING, FONT_SIZES, BORDER_RADIUS } from '../constants/theme';

type BookAppointmentScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'BookAppointment'
>;

type BookAppointmentScreenRouteProp = RouteProp<
  RootStackParamList,
  'BookAppointment'
>;

interface BookAppointmentScreenProps {
  navigation: BookAppointmentScreenNavigationProp;
  route: BookAppointmentScreenRouteProp;
}

export const BookAppointmentScreen: React.FC<BookAppointmentScreenProps> = ({
  navigation,
  route,
}) => {
  const [selectedService, setSelectedService] = useState<Service | undefined>(
    route.params?.service
  );
  const [selectedBarber, setSelectedBarber] = useState<Barber | undefined>(
    route.params?.barber
  );
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [selectedTime, setSelectedTime] = useState<string | undefined>();

  const handleBooking = () => {
    if (!selectedService || !selectedBarber || !selectedTime) {
      Alert.alert(
        'Campos Obrigatórios',
        'Por favor, preencha todos os campos para continuar.'
      );
      return;
    }

    Alert.alert(
      'Agendamento Confirmado! 🎉',
      `Seu agendamento foi realizado com sucesso!\n\nServiço: ${selectedService.name}\nProfissional: ${selectedBarber.name}\nData: ${selectedDate.toLocaleDateString('pt-BR')}\nHorário: ${selectedTime}`,
      [
        {
          text: 'OK',
          onPress: () => navigation.navigate('Home'),
        },
      ]
    );
  };

  const renderDateSelector = () => {
    const dates = [];
    for (let i = 0; i < 7; i++) {
      const date = new Date();
      date.setDate(date.getDate() + i);
      dates.push(date);
    }

    return (
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {dates.map((date, index) => {
          const isSelected =
            selectedDate.toDateString() === date.toDateString();
          return (
            <TouchableOpacity
              key={index}
              style={[
                styles.dateCard,
                isSelected && styles.dateCardSelected,
              ]}
              onPress={() => setSelectedDate(date)}
            >
              <Text
                style={[
                  styles.dateDay,
                  isSelected && styles.dateTextSelected,
                ]}
              >
                {date.toLocaleDateString('pt-BR', { weekday: 'short' })}
              </Text>
              <Text
                style={[
                  styles.dateNumber,
                  isSelected && styles.dateTextSelected,
                ]}
              >
                {date.getDate()}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <MaterialIcons name="arrow-back" size={24} color={COLORS.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.title}>Novo Agendamento</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        {/* Service Selection */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Selecione o Serviço</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {SERVICES.map((service) => {
              const isSelected = selectedService?.id === service.id;
              return (
                <TouchableOpacity
                  key={service.id}
                  style={[
                    styles.serviceCard,
                    isSelected && styles.serviceCardSelected,
                  ]}
                  onPress={() => setSelectedService(service)}
                >
                  <MaterialIcons
                    name={service.icon as any}
                    size={24}
                    color={isSelected ? COLORS.white : COLORS.primary}
                  />
                  <Text
                    style={[
                      styles.serviceName,
                      isSelected && styles.serviceNameSelected,
                    ]}
                  >
                    {service.name}
                  </Text>
                  <Text
                    style={[
                      styles.servicePrice,
                      isSelected && styles.servicePriceSelected,
                    ]}
                  >
                    R$ {service.price}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>

        {/* Barber Selection */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Escolha o Profissional</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {BARBERS.map((barber) => {
              const isSelected = selectedBarber?.id === barber.id;
              return (
                <TouchableOpacity
                  key={barber.id}
                  style={[
                    styles.barberCard,
                    isSelected && styles.barberCardSelected,
                  ]}
                  onPress={() => setSelectedBarber(barber)}
                >
                  <View
                    style={[
                      styles.barberPhotoContainer,
                      isSelected && styles.barberPhotoContainerSelected,
                    ]}
                  >
                    <Text style={styles.barberPhoto}>{barber.photo}</Text>
                  </View>
                  <Text
                    style={[
                      styles.barberName,
                      isSelected && styles.barberNameSelected,
                    ]}
                  >
                    {barber.name}
                  </Text>
                  <View style={styles.barberRating}>
                    <MaterialIcons
                      name="star"
                      size={14}
                      color={COLORS.primary}
                    />
                    <Text style={styles.barberRatingText}>
                      {barber.rating}
                    </Text>
                  </View>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>

        {/* Date Selection */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Escolha a Data</Text>
          {renderDateSelector()}
        </View>

        {/* Time Selection */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Escolha o Horário</Text>
          <View style={styles.timeGrid}>
            {TIME_SLOTS.map((time) => {
              const isSelected = selectedTime === time;
              const isAvailable = Math.random() > 0.3; // Mock availability

              return (
                <TouchableOpacity
                  key={time}
                  style={[
                    styles.timeSlot,
                    isSelected && styles.timeSlotSelected,
                    !isAvailable && styles.timeSlotUnavailable,
                  ]}
                  onPress={() => isAvailable && setSelectedTime(time)}
                  disabled={!isAvailable}
                >
                  <Text
                    style={[
                      styles.timeText,
                      isSelected && styles.timeTextSelected,
                      !isAvailable && styles.timeTextUnavailable,
                    ]}
                  >
                    {time}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Summary */}
        {selectedService && selectedBarber && selectedTime && (
          <Card style={styles.summaryCard} variant="elevated">
            <Text style={styles.summaryTitle}>Resumo do Agendamento</Text>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Serviço:</Text>
              <Text style={styles.summaryValue}>{selectedService.name}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Profissional:</Text>
              <Text style={styles.summaryValue}>{selectedBarber.name}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Data:</Text>
              <Text style={styles.summaryValue}>
                {selectedDate.toLocaleDateString('pt-BR')}
              </Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Horário:</Text>
              <Text style={styles.summaryValue}>{selectedTime}</Text>
            </View>
            <View style={styles.summaryDivider} />
            <View style={styles.summaryRow}>
              <Text style={styles.summaryTotalLabel}>Total:</Text>
              <Text style={styles.summaryTotalValue}>
                R$ {selectedService.price.toFixed(2)}
              </Text>
            </View>
          </Card>
        )}

        <Button
          title="Confirmar Agendamento"
          onPress={handleBooking}
          size="large"
          style={styles.bookButton}
        />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: SPACING.lg,
    backgroundColor: COLORS.white,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: BORDER_RADIUS.md,
    backgroundColor: COLORS.gray100,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: FONT_SIZES.xl,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  content: {
    padding: SPACING.lg,
  },
  section: {
    marginBottom: SPACING.xl,
  },
  sectionTitle: {
    fontSize: FONT_SIZES.lg,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: SPACING.md,
  },
  serviceCard: {
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.md,
    marginRight: SPACING.md,
    alignItems: 'center',
    minWidth: 100,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  serviceCardSelected: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primaryDark,
  },
  serviceName: {
    fontSize: FONT_SIZES.sm,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginTop: SPACING.sm,
    textAlign: 'center',
  },
  serviceNameSelected: {
    color: COLORS.white,
  },
  servicePrice: {
    fontSize: FONT_SIZES.md,
    fontWeight: '700',
    color: COLORS.primary,
    marginTop: SPACING.xs,
  },
  servicePriceSelected: {
    color: COLORS.white,
  },
  barberCard: {
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.md,
    marginRight: SPACING.md,
    alignItems: 'center',
    minWidth: 100,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  barberCardSelected: {
    borderColor: COLORS.primary,
  },
  barberPhotoContainer: {
    width: 60,
    height: 60,
    borderRadius: BORDER_RADIUS.full,
    backgroundColor: COLORS.gray100,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.sm,
  },
  barberPhotoContainerSelected: {
    borderWidth: 3,
    borderColor: COLORS.primary,
  },
  barberPhoto: {
    fontSize: 28,
  },
  barberName: {
    fontSize: FONT_SIZES.sm,
    fontWeight: '600',
    color: COLORS.textPrimary,
    textAlign: 'center',
    marginBottom: SPACING.xs,
  },
  barberNameSelected: {
    color: COLORS.primary,
  },
  barberRating: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  barberRatingText: {
    fontSize: FONT_SIZES.xs,
    fontWeight: '600',
    color: COLORS.textSecondary,
    marginLeft: SPACING.xs,
  },
  dateCard: {
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.md,
    padding: SPACING.md,
    marginRight: SPACING.sm,
    alignItems: 'center',
    minWidth: 70,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  dateCardSelected: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primaryDark,
  },
  dateDay: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.textSecondary,
    textTransform: 'uppercase',
    marginBottom: SPACING.xs,
  },
  dateNumber: {
    fontSize: FONT_SIZES.xl,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  dateTextSelected: {
    color: COLORS.white,
  },
  timeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -SPACING.xs,
  },
  timeSlot: {
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.md,
    padding: SPACING.md,
    margin: SPACING.xs,
    minWidth: 70,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  timeSlotSelected: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primaryDark,
  },
  timeSlotUnavailable: {
    backgroundColor: COLORS.gray100,
    opacity: 0.5,
  },
  timeText: {
    fontSize: FONT_SIZES.sm,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
  timeTextSelected: {
    color: COLORS.white,
  },
  timeTextUnavailable: {
    color: COLORS.textTertiary,
  },
  summaryCard: {
    marginBottom: SPACING.lg,
  },
  summaryTitle: {
    fontSize: FONT_SIZES.lg,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: SPACING.md,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: SPACING.sm,
  },
  summaryLabel: {
    fontSize: FONT_SIZES.md,
    color: COLORS.textSecondary,
  },
  summaryValue: {
    fontSize: FONT_SIZES.md,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
  summaryDivider: {
    height: 1,
    backgroundColor: COLORS.gray200,
    marginVertical: SPACING.md,
  },
  summaryTotalLabel: {
    fontSize: FONT_SIZES.lg,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  summaryTotalValue: {
    fontSize: FONT_SIZES.xl,
    fontWeight: '700',
    color: COLORS.primary,
  },
  bookButton: {
    marginBottom: SPACING.lg,
  },
});
