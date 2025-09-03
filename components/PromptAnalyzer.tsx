import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { MusicPromptData } from '../types';
import { analyzePromptQuality, quickQualityCheck, PromptAnalysis } from '../utils/promptAnalyzer';

interface PromptAnalyzerProps {
  formData: MusicPromptData;
  onSuggestionApply?: (field: keyof MusicPromptData, value: any) => void;
}

export default function PromptAnalyzer({ formData, onSuggestionApply }: PromptAnalyzerProps) {
  const [analysis, setAnalysis] = useState<PromptAnalysis | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showDetailed, setShowDetailed] = useState(false);
  const [quickCheck, setQuickCheck] = useState(quickQualityCheck(formData));

  // Update quick check when form data changes
  useEffect(() => {
    setQuickCheck(quickQualityCheck(formData));
  }, [formData]);

  const runDetailedAnalysis = async () => {
    setIsAnalyzing(true);
    try {
      const result = await analyzePromptQuality(formData);
      setAnalysis(result);
      setShowDetailed(true);
    } catch (error) {
      console.error('Analysis failed:', error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return '#4CAF50';
    if (score >= 60) return '#FF9800';
    return '#f44336';
  };

  const getScoreIcon = (score: number) => {
    if (score >= 80) return 'checkmark-circle';
    if (score >= 60) return 'warning';
    return 'alert-circle';
  };

  return (
    <View style={styles.container}>
      {/* Quick Quality Check */}
      <View style={styles.quickCheck}>
        <View style={styles.scoreHeader}>
          <Ionicons 
            name={getScoreIcon(quickCheck.score)} 
            size={24} 
            color={getScoreColor(quickCheck.score)} 
          />
          <Text style={styles.scoreTitle}>Prompt Quality</Text>
          <Text style={[styles.scoreValue, { color: getScoreColor(quickCheck.score) }]}>
            {quickCheck.score}%
          </Text>
        </View>
        
        <View style={styles.progressBar}>
          <View 
            style={[
              styles.progressFill, 
              { 
                width: `${quickCheck.score}%`,
                backgroundColor: getScoreColor(quickCheck.score)
              }
            ]} 
          />
        </View>

        {quickCheck.issues.length > 0 && (
          <View style={styles.issues}>
            {quickCheck.issues.map((issue, index) => (
              <Text key={index} style={styles.issueText}>
                • {issue}
              </Text>
            ))}
          </View>
        )}

        <TouchableOpacity 
          style={styles.analyzeButton} 
          onPress={runDetailedAnalysis}
          disabled={isAnalyzing}
        >
          {isAnalyzing ? (
            <ActivityIndicator size="small" color="#ffffff" />
          ) : (
            <>
              <Ionicons name="analytics" size={16} color="#ffffff" />
              <Text style={styles.analyzeButtonText}>AI Analysis</Text>
            </>
          )}
        </TouchableOpacity>
      </View>

      {/* Detailed Analysis */}
      {showDetailed && analysis && (
        <ScrollView style={styles.detailedAnalysis} showsVerticalScrollIndicator={false}>
          <View style={styles.analysisHeader}>
            <Text style={styles.analysisTitle}>AI Analysis Results</Text>
            <Text style={[styles.overallScore, { color: getScoreColor(analysis.overallScore * 10) }]}>
              {analysis.overallScore}/10
            </Text>
          </View>

          {/* Score Breakdown */}
          <View style={styles.scoreBreakdown}>
            <Text style={styles.sectionTitle}>Score Breakdown</Text>
            {Object.entries(analysis.scores).map(([key, score]) => (
              <View key={key} style={styles.scoreRow}>
                <Text style={styles.scoreLabel}>
                  {key.charAt(0).toUpperCase() + key.slice(1)}
                </Text>
                <View style={styles.scoreBarContainer}>
                  <View style={styles.scoreBar}>
                    <View 
                      style={[
                        styles.scoreBarFill, 
                        { 
                          width: `${score * 10}%`,
                          backgroundColor: getScoreColor(score * 10)
                        }
                      ]} 
                    />
                  </View>
                  <Text style={styles.scoreNumber}>{score}/10</Text>
                </View>
              </View>
            ))}
          </View>

          {/* Strengths */}
          {analysis.strengths.length > 0 && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>✅ Strengths</Text>
              {analysis.strengths.map((strength, index) => (
                <Text key={index} style={styles.strengthText}>
                  • {strength}
                </Text>
              ))}
            </View>
          )}

          {/* Improvements */}
          {analysis.improvements.length > 0 && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>🔧 Improvements</Text>
              {analysis.improvements.map((improvement, index) => (
                <Text key={index} style={styles.improvementText}>
                  • {improvement}
                </Text>
              ))}
            </View>
          )}

          {/* Suggestions */}
          {analysis.suggestions.length > 0 && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>💡 Suggestions</Text>
              {analysis.suggestions.map((suggestion, index) => (
                <Text key={index} style={styles.suggestionText}>
                  • {suggestion}
                </Text>
              ))}
            </View>
          )}

          <TouchableOpacity 
            style={styles.closeButton}
            onPress={() => setShowDetailed(false)}
          >
            <Text style={styles.closeButtonText}>Close Analysis</Text>
          </TouchableOpacity>
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#2a2a2a',
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 20,
    marginBottom: 20,
  },
  quickCheck: {
    marginBottom: 16,
  },
  scoreHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  scoreTitle: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
    flex: 1,
  },
  scoreValue: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  progressBar: {
    height: 8,
    backgroundColor: '#444444',
    borderRadius: 4,
    marginBottom: 12,
  },
  progressFill: {
    height: '100%',
    borderRadius: 4,
  },
  issues: {
    marginBottom: 12,
  },
  issueText: {
    color: '#ffcc80',
    fontSize: 14,
    marginBottom: 4,
  },
  analyzeButton: {
    backgroundColor: '#4CAF50',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
    gap: 8,
  },
  analyzeButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
  },
  detailedAnalysis: {
    maxHeight: 400,
    borderTopWidth: 1,
    borderTopColor: '#444444',
    paddingTop: 16,
  },
  analysisHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  analysisTitle: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  overallScore: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  scoreBreakdown: {
    marginBottom: 16,
  },
  sectionTitle: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },
  scoreRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  scoreLabel: {
    color: '#cccccc',
    fontSize: 14,
    width: 100,
  },
  scoreBarContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  scoreBar: {
    flex: 1,
    height: 6,
    backgroundColor: '#444444',
    borderRadius: 3,
  },
  scoreBarFill: {
    height: '100%',
    borderRadius: 3,
  },
  scoreNumber: {
    color: '#cccccc',
    fontSize: 12,
    width: 30,
  },
  section: {
    marginBottom: 16,
  },
  strengthText: {
    color: '#81C784',
    fontSize: 14,
    marginBottom: 4,
  },
  improvementText: {
    color: '#FFB74D',
    fontSize: 14,
    marginBottom: 4,
  },
  suggestionText: {
    color: '#64B5F6',
    fontSize: 14,
    marginBottom: 4,
  },
  closeButton: {
    backgroundColor: '#666666',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 8,
  },
  closeButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
  },
});