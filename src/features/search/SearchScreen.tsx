import { FC, useCallback, useRef, useState } from 'react'
import { FlatList, Keyboard, ScrollView, StyleSheet, TextInput, TouchableWithoutFeedback, View } from 'react-native'
import Container from '../../components/global/Container'
import AppHeader from '../../components/global/AppHeader'
import { RFPercentage, RFValue } from 'react-native-responsive-fontsize'
import { BOTTOM_TAB_HEIGHT } from '../../constants/constants'
import { SearchIcon } from '../../assets/icons/svgs'
import { Colors, Fonts } from '../../constants/enums'
import { usePlayerStore } from '../../store/usePlayerStore'
import { useQuery } from '@apollo/client/react'
import { GET_PODCASTS } from '../../graphQL/queries'
import CustomText from '../../components/global/CustomText'
import PodcastItem from '../../components/ui/search/PodcastItem'
import { Podcast } from '../../types/graphql'
import { debounce } from 'lodash';

const SearchScreen: FC = () => {
  const [searchQuery, setSearchQuery] = useState('')
  const inputRef = useRef<TextInput>(null)
  const { user } = usePlayerStore()

  const { data, loading, error, refetch } = useQuery(GET_PODCASTS, {
    variables: {
      where: {
        title: {
          contains: searchQuery
        }
      },
      userId: user?.id,
    },
    skip: !user?.id
  })

  const debouncedRefetch = useCallback(
    debounce((text: string) => {
        refetch({
            where: { title: { contains: text } },
            userId: user?.id,
        });
    }, 400),
    [refetch, user?.id]
);

  const handleSearch = (text: string) => {
    setSearchQuery(text);
    debouncedRefetch(text)
  }

  const renderItem = useCallback(({ item }: { item: Podcast }) => (
    <PodcastItem item={item} />
  ), [])

  return (
    <TouchableWithoutFeedback
      onPress={() => {
        Keyboard.dismiss()
        inputRef.current?.blur()
      }}
      accessible={false}
    >
      <Container>
        <AppHeader
          title='Search'
        />
        <ScrollView
          style={{ flex: 1, zIndex: 2 }}
          contentContainerStyle={styles.contentContainer}
          showsVerticalScrollIndicator={false}
        // scrollEnabled={false}
        >
          <View style={styles.inputView}>
            <SearchIcon color={'#fff'} height={22} width={22} />
            <TextInput
              ref={inputRef}
              style={styles.input}
              value={searchQuery}
              onChangeText={handleSearch}
              placeholder='Search Podcasts...'
              placeholderTextColor={Colors.inactive}
            />
          </View>

          {
            loading ?
              <CustomText
                text='Loading...'
              />
              :
              error ?
                <CustomText
                  text={error?.message}
                />
                :
                <FlatList
                  data={data?.podcasts || []}
                  renderItem={renderItem}
                  scrollEnabled={false}
                  showsVerticalScrollIndicator={false}
                  keyExtractor={item => item.id}
                  contentContainerStyle={styles.listContent}
                  ListEmptyComponent={
                    <View style={styles.emptyContainer}>
                      <CustomText
                        text='No Podcasts found! try a different search '
                        fontFamily={Fonts.Medium}
                      />
                    </View>
                  }

                />
          }


        </ScrollView>
      </Container>
    </TouchableWithoutFeedback>
  )
}

export default SearchScreen

const styles = StyleSheet.create({
  contentContainer: {
    paddingTop: RFPercentage(1),
    paddingBottom: BOTTOM_TAB_HEIGHT,
    gap: 15
  },
  inputView: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: '2%',
    paddingHorizontal: '4%',
    backgroundColor: Colors.backgroundLight,
    gap: 5,
    borderRadius: RFValue(25)
  },
  input: {
    flex: 1,
    color: Colors.text,
    fontFamily: Fonts.Medium,
    opacity: 0.8
  },
  emptyContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    opacity: 0.5
  },
  listContent: {
    paddingHorizontal: RFPercentage(1),
    gap: RFPercentage(1)
  },
})