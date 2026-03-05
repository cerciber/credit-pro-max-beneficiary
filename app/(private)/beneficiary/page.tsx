'use client';

import { AddCircleOutline } from '@mui/icons-material';
import { Box, Link, MenuItem, TextField, Typography } from '@mui/material';
import { useEffect, useMemo, useState } from 'react';
import Card from '@/app/components/Card';
import Button from '@/app/components/Button';

const beneficiaryCountOptions = [1, 2];
const relationshipOptions = ['Padre', 'Madre', 'Hermano', 'Hijo', 'Cónyuge'];
const percentageOptions = ['25%', '50%', '75%', '100%'];

interface BeneficiaryFormData {
  firstName: string;
  lastName: string;
  relationship: string;
  percentage: string;
}

const buildDefaultBeneficiaries = (count: number): BeneficiaryFormData[] => {
  return Array.from({ length: count }, () => ({
    firstName: '',
    lastName: '',
    relationship: '',
    percentage: '',
  }));
};

const fieldSx = {
  '& .MuiOutlinedInput-root': {
    backgroundColor: '#FFFFFF',
    '& fieldset': {
      borderColor: '#9FB2C3',
    },
    '&:hover fieldset': {
      borderColor: '#7F97AB',
    },
    '&.Mui-focused fieldset': {
      borderColor: '#4D70D1',
    },
  },
  '& .MuiInputLabel-root': {
    color: '#496374',
  },
};

export default function BeneficiaryPage(): React.ReactNode {
  const [beneficiaryCount, setBeneficiaryCount] = useState<number>(2);
  const [beneficiaries, setBeneficiaries] = useState<BeneficiaryFormData[]>(
    buildDefaultBeneficiaries(2)
  );
  const [hasSubmitted, setHasSubmitted] = useState<boolean>(false);

  useEffect(() => {
    window.parent.postMessage({ type: 'CREDIT_FLOW_READY' }, '*');
  }, []);

  const visibleBeneficiaries = useMemo(
    () => beneficiaries.slice(0, beneficiaryCount),
    [beneficiaries, beneficiaryCount]
  );

  const updateBeneficiary = (
    index: number,
    key: keyof BeneficiaryFormData,
    value: string
  ): void => {
    setBeneficiaries((previousBeneficiaries) => {
      const next = [...previousBeneficiaries];
      next[index] = { ...next[index], [key]: value };
      return next;
    });
  };

  const handleCountChange = (countValue: number): void => {
    setBeneficiaryCount(countValue);
    setBeneficiaries((previousBeneficiaries) => {
      if (previousBeneficiaries.length >= countValue) {
        return previousBeneficiaries;
      }

      const missing = countValue - previousBeneficiaries.length;
      const defaults = buildDefaultBeneficiaries(missing);
      return [...previousBeneficiaries, ...defaults];
    });
  };

  const isFieldEmpty = (value: string): boolean => value.trim().length === 0;

  const isBeneficiaryComplete = (beneficiary: BeneficiaryFormData): boolean => {
    return (
      !isFieldEmpty(beneficiary.firstName) &&
      !isFieldEmpty(beneficiary.lastName) &&
      !isFieldEmpty(beneficiary.relationship) &&
      !isFieldEmpty(beneficiary.percentage)
    );
  };

  const isFormComplete = visibleBeneficiaries.every(isBeneficiaryComplete);

  return (
    <Card data-testid="beneficiary-page-card">
      <Box sx={{ maxWidth: 560, mx: 'auto' }}>
        <Typography variant="h2" sx={{ mb: 5, textAlign: 'center' }}>
          Su crédito digital viene con un seguro de vida
        </Typography>

        <Typography variant="body1" sx={{ mb: 2.5, textAlign: 'center' }}>
          La diferencia del valor asegurado se le pagará a los beneficiarios que
          usted registre.
        </Typography>

        <TextField
          select
          fullWidth
          label="¿Cuántos beneficiarios quiere registrar?"
          value={beneficiaryCount}
          onChange={(event) => handleCountChange(Number(event.target.value))}
          sx={{ ...fieldSx, mb: 2 }}
        >
          {beneficiaryCountOptions.map((option) => (
            <MenuItem key={option} value={option}>
              {option}
            </MenuItem>
          ))}
        </TextField>

        <Box sx={{ display: 'grid', gap: 2, mb: 5 }}>
          {visibleBeneficiaries.map((beneficiary, index) => (
            <Box key={`beneficiary-${index}`}>
              <Typography variant="h6" sx={{ mb: 1 }}>
                Beneficiario {index + 1}
              </Typography>

              <Box sx={{ display: 'grid', gap: 1.25 }}>
                <TextField
                  fullWidth
                  label="Primer nombre"
                  required
                  value={beneficiary.firstName}
                  onChange={(event) =>
                    updateBeneficiary(index, 'firstName', event.target.value)
                  }
                  error={hasSubmitted && isFieldEmpty(beneficiary.firstName)}
                  helperText={
                    hasSubmitted && isFieldEmpty(beneficiary.firstName)
                      ? 'El primer nombre es obligatorio'
                      : ' '
                  }
                  sx={fieldSx}
                />

                <TextField
                  fullWidth
                  label="Primer apellido"
                  required
                  value={beneficiary.lastName}
                  onChange={(event) =>
                    updateBeneficiary(index, 'lastName', event.target.value)
                  }
                  error={hasSubmitted && isFieldEmpty(beneficiary.lastName)}
                  helperText={
                    hasSubmitted && isFieldEmpty(beneficiary.lastName)
                      ? 'El primer apellido es obligatorio'
                      : ' '
                  }
                  sx={fieldSx}
                />

                <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 110px', gap: 1 }}>
                  <TextField
                    select
                    fullWidth
                    label="Parentesco"
                    required
                    value={beneficiary.relationship}
                    onChange={(event) =>
                      updateBeneficiary(
                        index,
                        'relationship',
                        event.target.value
                      )
                    }
                    error={hasSubmitted && isFieldEmpty(beneficiary.relationship)}
                    helperText={
                      hasSubmitted && isFieldEmpty(beneficiary.relationship)
                        ? 'Seleccione un parentesco'
                        : ' '
                    }
                    sx={fieldSx}
                  >
                    <MenuItem value="" disabled>
                      Seleccione
                    </MenuItem>
                    {relationshipOptions.map((option) => (
                      <MenuItem key={option} value={option}>
                        {option}
                      </MenuItem>
                    ))}
                  </TextField>

                  <TextField
                    select
                    fullWidth
                    label="%"
                    required
                    value={beneficiary.percentage}
                    onChange={(event) =>
                      updateBeneficiary(index, 'percentage', event.target.value)
                    }
                    error={hasSubmitted && isFieldEmpty(beneficiary.percentage)}
                    helperText={
                      hasSubmitted && isFieldEmpty(beneficiary.percentage)
                        ? 'Seleccione un porcentaje'
                        : ' '
                    }
                    sx={fieldSx}
                  >
                    <MenuItem value="" disabled>
                      %
                    </MenuItem>
                    {percentageOptions.map((option) => (
                      <MenuItem key={option} value={option}>
                        {option}
                      </MenuItem>
                    ))}
                  </TextField>
                </Box>
              </Box>
            </Box>
          ))}
        </Box>

        <Button
          type="button"
          colorStyle="primary"
          sx={{ width: '100%', mt: 3 }}
          onClick={() => {
            setHasSubmitted(true);
            if (!isFormComplete) {
              return;
            }
            window.parent.postMessage({ type: 'CREDIT_FLOW_CONTINUE' }, '*');
          }}
        >
          Continuar
        </Button>
      </Box>
    </Card>
  );
}
